import assert from 'node:assert/strict'
import {test} from 'node:test'
import {investigations} from '../../src/degree/investigations'
import {sequence,viewAt,publicCopy} from '../../src/degree/labs/sequence'
import {withheld} from '../../src/degree/labs/withheld'
import {followup,interimFeedback,deferred,affected} from '../../src/degree/labs/followup'
import {labKey,csv,readSelection} from '../../src/degree/labs/record'
import {analyze} from '../../src/degree/labs/statistics'
import {evaluate} from '../../src/degree/mark'
import {parseArchive,transferable,newer} from '../../src/core/records'

test('each forecast releases the right evidence and only the questions which now have enough information',async()=>{
  const keys=new Set(investigations.map(row=>row.course+'/'+row.week))
  for(const map of [withheld,followup,deferred,affected,interimFeedback])for(const key of Object.keys(map))assert(keys.has(key),key)
  const stats={staged:0,steps:0,two:0,cells:0,prose:0,initial:0,late:0}
  for(const row of investigations){
    const lab=await row.read(),trials=sequence(row)
    const name=row.course+'/'+row.week
    assert(trials.length<=2,name)
    if(trials.length)stats.staged++
    if(trials.length===2)stats.two++
    assert.deepEqual(publicCopy(row,lab),lab)
    const opening=viewAt(row,lab,0)
    const allocated=new Set<string>(),delayed=new Set<number>()
    for(const [i,t] of trials.entries()){
      const before=viewAt(row,lab,i),after=viewAt(row,lab,i+1)
      stats.steps++
      assert(t.label.trim()&&t.prompt.trim()&&(t.text.trim()||t.cells.length),name)
      if(t.text)stats.prose++
      assert(!before.reportReady)
      assert.equal(after.seen.at(-1)?.id,t.id)
      for(const [r,c] of t.cells){
        const cell=r+','+c
        assert(!allocated.has(cell),name+' repeats '+cell)
        allocated.add(cell)
        assert.equal(before.table.rows[r][c],null)
        assert(Number.isFinite(after.table.rows[r][c]))
        assert.equal(after.table.rows[r][c],lab.record.rows[r][c])
        stats.cells++
      }
      for(const n of t.defer){
        assert(!delayed.has(n))
        delayed.add(n)
        assert.equal(before.problems[n-1].task,undefined)
        assert(after.problems[n-1].task)
        assert(!after.problems[n-1].guided,name)
      }
      for(const n of t.affected){
        assert(before.problems[n-1].task)
        assert(after.problems[n-1].guided)
      }
    }
    assert.equal(allocated.size,withheld[name]?.cells.length??0,name)
    const full=viewAt(row,lab,trials.length)
    assert(full.reportReady)
    assert.deepEqual(full.table,lab.record)
    assert.deepEqual(full.problems.map(p=>p.task),lab.tasks)
    assert.equal(full.reserved.length,0)
    stats.initial+=opening.problems.filter(p=>p.task).length
    stats.late+=delayed.size
    for(const p of opening.problems){
      const q=p.task
      if(!q)continue
      assert(!p.guided)
      const answer=q.kind==='number'?q.value:q.correct
      assert.equal(evaluate(q,String(answer)).state,'correct',name+' '+p.n)
    }
  }
  assert.deepEqual(stats,{staged:121,steps:130,two:9,cells:595,prose:12,initial:349,late:197})
})

test('reserved cells cannot influence row selection, CSV, a regression, its residuals or interim answers',async()=>{
  let pairs=0
  for(const row of investigations){
    const lab=await row.read()
    for(let step=0;step<sequence(row).length;step++){
      const view=viewAt(row,lab,step)
      // Only the observations vary. Preserve the same setup figure and
      // independent answers while replacing every unreleased measurement.
      const alternate={...lab,record:structuredClone(lab.record)}
      for(const t of view.pending)for(const [i,j] of t.cells)alternate.record.rows[i][j]=987654321.001+i+j*100
      const other=viewAt(row,alternate,step)
      assert.deepEqual(other,view)
      const r=view.table,file=csv(r),body=file.trimEnd().split('\r\n').slice(1)
      assert.equal(file,csv(other.table))
      assert.equal(body.length,r.rows.length)
      for(const [i,values] of r.rows.entries()){
        const fields=body[i].split(',')
        assert.equal(fields.length,r.columns.length)
        for(const [j,n] of values.entries())assert.equal(fields[j],n===null?'':String(n))
      }
      for(const [x] of r.columns.entries())for(const [y] of r.columns.entries()){
        if(x===y)continue
        const selection={x,y,mask:'1'.repeat(r.rows.length)}
        const enabled=readSelection(r,selection)
        const pairsUsed=r.rows.filter(p=>p[x]!==null&&p[y]!==null)
        const fit=analyze(r,selection)
        assert.deepEqual(fit,analyze(other.table,selection))
        assert.equal(fit?.n??0,pairsUsed.length)
        for(const [i,values] of r.rows.entries()){
          const complete=values[x]!==null&&values[y]!==null
          assert.equal(enabled.mask[i],complete?'1':'0')
          if(!fit?.fit)continue
          const v=fit.fit.values[i]
          assert.equal(v.used,complete)
          assert.equal(v.predicted===null,values[x]===null)
          assert.equal(v.residual===null,!complete)
        }
        pairs++
      }
    }
  }
  assert(pairs>500)
})

test('independent forecasts and explicit skips survive a late draft, a stale tab and archive restore',()=>{
  const row=investigations.find(r=>r.course==='linear'&&r.week==='14')!
  const make=(part:Parameters<typeof labKey>[1],value:unknown,at=1)=>({key:labKey(row,part),rev:'a'+at,at,value})
  const first=make('release1',{text:'The two directions are independent.'})
  const late=make('release1',{text:'Different response'},2)
  const draft=make('forecast1','writing')
  const entries=[first,make('release2',{text:''}),make('staged',true),draft]
  assert(entries.every(transferable))
  assert(!newer(late,first))
  assert(newer(first,late))
  assert(newer(make('forecast1','changed',2),draft))
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries})),entries)
  for(const bad of [null,{text:42},{text:'x'.repeat(2401)},{text:'ok',score:1},'draft']){
    assert(!transferable(make('release1',bad)))
  }
  assert(!transferable({...first,key:first.key.replace(/release1$/,'release3')}))
})

test('a two-stage comparison can supply one result while keeping its independent check out of feedback',async()=>{
  const row=investigations.find(r=>r.course==='linear'&&r.week==='14')!
  const lab=await row.read(),start=viewAt(row,lab,0),middle=viewAt(row,lab,1),end=viewAt(row,lab,2)
  assert.equal(start.problems[2].task,undefined)
  assert(middle.problems[2].task)
  assert(!middle.problems[2].guided)
  assert.equal(middle.problems[3].task,undefined)
  assert.notEqual(middle.problems[2].task.check,end.problems[2].task?.check)
  assert(end.problems[2].guided)
  assert(end.problems[3].task&&!end.problems[3].guided)
  assert(end.reportReady)
})
