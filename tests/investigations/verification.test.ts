import {test} from 'node:test'
import assert from 'node:assert/strict'
import {investigations} from '../../src/degree/investigations'
import {weeks} from '../../src/degree/editions'
import {clearSelection,csv,labKey,labUrl,readSelection,toggleRow} from '../../src/degree/labs/record'
import {analyze} from '../../src/degree/labs/statistics'
import {findStudy} from '../../src/degree/discovery'
import {evaluate,fresh,record,workbookKey} from '../../src/degree/mark'
import {parseArchive,transferable} from '../../src/core/records'
import {courseInventory} from '../../src/degree/inventory'

test('every data investigation belongs to a live week, with a unique route and a stable record',()=>{
  const counts=courseInventory()
  assert.equal(counts.investigationSubjects*4,counts.courseInvestigations)
  assert.equal(counts.courseInvestigations,investigations.length)
  assert.equal(new Set(investigations.map(labUrl)).size,investigations.length)
  for(const row of investigations){
    assert(weeks.some(w=>w.id===row.week&&w.course===row.course))
    assert.equal(labUrl(row),'/courses/'+row.course+'/lab-'+row.week)
    assert.match(row.edition,/^[0-9a-f]{12}$/)
    assert(findStudy(row.title).some(r=>r.href===labUrl(row)),row.title)
  }
})
for(const course of new Set(investigations.map(r=>r.course))){
  test(course+' data investigations agree with independent solutions from the supplied columns',async()=>{
    const {cases}:{cases:Record<string,(rows:number[][])=>number[]>}=await import('./'+course+'.ts')
    const set=investigations.filter(r=>r.course===course)
    assert.deepEqual(set.map(r=>r.week),Object.keys(cases).sort())
    for(const row of set){
      const lab=await row.read(),table=lab.record
      assert.equal(row.title,lab.title)
      assert.equal(row.rows,table.rows.length)
      assert.equal(row.tasks,lab.tasks.length)
      const answers=cases[row.week](table.rows.map(v=>[...v]))
      const text=csv(table)
      assert.equal(text.split('\r\n').length,table.rows.length+2)
      assert.deepEqual(text.trimEnd().split('\r\n').slice(1).map(s=>s.split(',').map(Number)),table.rows)
      let j=0
      for(const q of lab.tasks){
        if(q.kind==='number'){
          const ref=answers[j++]
          assert(Number.isFinite(ref),q.prompt)
          assert.equal(evaluate(q,ref+' '+q.unit).state,'correct',q.prompt+' → '+ref)
        }
      }
      assert.equal(answers.length,j)
    }
  })
}
const series={title:'Fixture',method:'Synthetic',columns:['x','y'],rows:[[0,1],[1,70],[2,5],[3,7],[4,-5]]}
test('a withheld measurement cannot enter the fit, and extrapolation is flagged separately',()=>{
  let s=clearSelection(series)
  assert.equal(analyze(series,s),undefined)
  s=toggleRow(s,0)
  assert.deepEqual(analyze(series,s),{n:1,mean:1,sd:undefined,fit:undefined})
  s=toggleRow(toggleRow(s,2),3)
  const out=analyze(series,s)!
  assert.equal(out.n,3)
  const fit=out.fit!
  assert.equal(fit.slope,2)
  assert(Math.abs(fit.intercept-1)<1e-13)
  assert.equal(fit.r2,1)
  for(const [i,predicted,residual,outside] of [[1,3,67,false],[4,9,-14,true]] as const){
    const v=fit.values[i]
    assert.equal(v.used,false)
    assert.equal(v.outside,outside)
    assert(v.predicted!==null&&v.residual!==null)
    assert(Math.abs(v.predicted-predicted)<1e-13)
    assert(Math.abs(v.residual-residual)<1e-13)
  }
  assert.deepEqual(readSelection(series,{mask:'11',x:0,y:1}),clearSelection(series))
  assert.deepEqual(readSelection(series,{mask:'01001',x:4,y:5}),clearSelection(series))
  assert.equal(toggleRow(s,5),s)
})
test('constant columns, large offsets and a perfect fit use meaningful descriptive statistics',()=>{
  const sel={x:0,y:1,mask:'11111'}
  const rows=series.rows.map(([x])=>[x+1e12,2*x+1])
  const result=analyze({...series,rows},sel)!
  assert.equal(result.sd,Math.sqrt(10))
  assert.equal(result.fit!.intercept,1-2e12)
  const flat=analyze({...series,rows:rows.map(([x])=>[x,7])},sel)!
  assert.equal(flat.sd,0)
  assert.equal(flat.fit!.r2,undefined)
  assert.equal(flat.fit!.slope,0)
  assert.equal(analyze({...series,rows:rows.map(([x])=>[1,x])},sel)!.fit,undefined)
})
test('CSV quotes embedded punctuation, rejects formulas and never interpolates private text',()=>{
  assert(csv({...series,columns:['A, "raw"','B']}).startsWith('"A, ""raw""","B"\r\n'))
  for(const s of ['=1+2','  +1','@foo','  -q','p\nq'])assert.throws(()=>csv({...series,columns:['a',s]}))
  assert.throws(()=>csv({...series,rows:[[1,NaN]]}))
})
test('investigation records round-trip without crossing assessments, weeks or obsolete scores',()=>{
  const row=investigations[0]
  const item=(key:string,value:unknown)=>({key,value,at:1,rev:'v1'})
  const right={state:'correct',note:'ok'} as const
  const attempt=record({...fresh,entry:'5'},right,true)
  assert.equal(attempt.first,'guided')
  assert.equal(attempt.reveal,false)
  assert.equal(record({...attempt,entry:'6'},right,false).first,'guided')
  const first=record({...fresh,entry:'5'},right,false)
  assert.equal(record({...first,entry:'6'},right,true).first,'met')
  const key=labKey(row,'q1')
  assert.notEqual(key,labKey({...row,edition:'001122334455'},'q1'))
  assert.notEqual(key,workbookKey(row.course,row.week,'q1-'+row.edition))
  const entries=[item(key,attempt),item(labKey(row,'opened'),true),item(labKey(row,'prediction'),'note'),
    item(labKey(row,'report'),'report'),item(labKey(row,'review'),false),item(labKey(row,'guided'),true),
    item(labKey(row,'analysis'),clearSelection(series))]
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries})),entries)
  for(const bad of [item(key+'-x',attempt),item(key.slice(0,-1)+'6',first),item(key,{...first,tries:0}),
    item(labKey(row,'prediction'),'x'.repeat(2401)),item(labKey(row,'report'),54),item(labKey(row,'opened'),'true'),
    item(labKey(row,'analysis'),{x:0,y:7,mask:'10000'}),item(labKey(row,'analysis'),{x:0,y:1,mask:'0001q'})]){
    assert(!transferable(bad),bad.key)
  }
})
