import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseArchive,handInRecord,newer,transferable,type Entry} from '../../src/core/records'
import {validPayload} from '../../src/core/payload'
import {currentArticle,type Forecast} from '../../src/degree/project/assembly/validation'
import {solve,observe,defaultSelection} from '../../src/degree/project/assembly/model'
import {recordKeys,articles,options,selected,allowable,forecastReadings,assemblyNotes,entry,initialForecast,
  initialDesign,initialAssessment,initialDefense,disposition} from '../../src/degree/project/assembly/record'

const r=solve(defaultSelection),other=solve({shaft:14,drive:25,bearing:'heavy'})
const k=recordKeys(r.id)
const forecast:Forecast={reason:'B must oppose A.',force:'−0.065 kN',estimate:'12466 h',help:false}
const first={...forecast,skipped:false}
const carry={alternative:other.id,basis:'The lighter pair saves effort.',experiment:'Try the changed route at the same mark.'}
const judge={point:'overlap',model:'consistent',plan:'measure',reason:'The interval straddles the limit.'} as const
const verdict={...judge,skipped:false}
const defense={objection:'Unknown bias',action:'Check the origin.',limits:'One mark'}
const row=(key:string,value:unknown,at=4):Entry=>({key,value,at,rev:'r'+at})
const archive=(rows:Entry[])=>JSON.stringify({app:'mechanical-mastery',entries:rows,schema:2,exported:10})
function db(rows:Entry[]){
  const saved=new Map(parseArchive(archive(rows)).map(e=>[e.key,e.value]))
  return {get:<T>(key:string)=>(saved.get(key)??undefined) as T|undefined}
}
test('a complete project for each of twelve assemblies crosses a file boundary with its own immutable decisions',()=>{
  const rows:Entry[]=[row(currentArticle,other.id)]
  for(const base of options){
    const keys=recordKeys(base.id)
    const alt=base.id===other.id?r.id:other.id
    const altDesign={...carry,alternative:alt}
    const change={...forecast,force:'−68 N',estimate:'5 µm',help:true}
    const fixed=[row(keys.scan.method,true),row(keys.drag.method,true),row(keys.scan.first,first),row(keys.carry,altDesign),row(keys.drag.first,{...change,skipped:false}),row(keys.verdict,verdict)]
    const drafts=[row(keys.scan.rough,forecast),row(keys.design,altDesign),row(keys.drag.rough,change),row(keys.judge,judge),row(keys.defense,defense)]
    for(const e of [...fixed,...drafts]){
      assert(transferable(e),e.key)
      assert.equal(handInRecord(e.key),fixed.includes(e))
      assert.equal(validPayload(e.key,null),drafts.includes(e))
      assert.equal(newer(row(e.key,e.value,7),e),drafts.includes(e))
      assert.equal(newer(row(e.key,e.value,1),e),fixed.includes(e))
      assert(!newer(e,e))
    }
    rows.push(...fixed,...drafts)
  }
  const book=db(rows)
  assert.equal(new Set(rows.map(e=>e.key)).size,133)
  assert.equal(articles(book).length,12)
  assert(articles(book).every(a=>a.stage==='drag'&&a.status==='Defense written'))
  assert.equal(selected(book).id,other.id)
  assert.equal(selected(book,r.id).id,r.id)
  assert.equal(selected(book,'AX-00-99-L').id,other.id)
  assert.equal(selected(db([])).id,r.id)
  assert.equal(assemblyNotes(book).filter(s=>s.startsWith('Calculated ·')).length,24)
  assert(!handInRecord(currentArticle)&&validPayload(currentArticle,null))
})

test('a notebook export preserves unfinished work without releasing the observation or answer',()=>{
  const rows=[row(k.scan.rough,forecast)]
  const draft=db(rows)
  assert.equal(articles(draft)[0].status,'Draft')
  const text=assemblyNotes(draft).join('\n')
  assert.match(text,/−0.065 kN \(−65 N\)/)
  assert.doesNotMatch(text,/Calculated ·|Simulated residual|Comparison ·|All six checks/)
  rows.push(row(k.scan.first,first),row(k.design,initialDesign))
  assert.equal(articles(db(rows))[0].status,'Calculated')
  rows.push(row(k.carry,carry),row(k.drag.rough,initialForecast))
  assert.equal(articles(db(rows))[0].status,'Ready for the trial')
  assert.doesNotMatch(assemblyNotes(db(rows)).join('\n'),/Simulated residual|Comparison ·/)
  rows.push(row(k.drag.first,{...initialForecast,skipped:true}),row(k.judge,initialAssessment))
  assert.equal(articles(db(rows))[0].status,'Awaiting judgment')
  const result=assemblyNotes(db(rows)).join('\n')
  assert.match(result,/Skipped/)
  assert.match(result,/Simulated residual/)
  assert.doesNotMatch(result,/Comparison ·/)
  rows.push(row(k.verdict,{...initialAssessment,skipped:true}),row(k.defense,initialDefense))
  assert.equal(articles(db(rows))[0].status,'Observation checked')
  assert.match(assemblyNotes(db(rows)).join('\n'),/Skipped judgment/)
  assert.deepEqual(assemblyNotes(db([])),[])
  const methodOnly=assemblyNotes(db([row(k.scan.method,true)]))
  assert(methodOnly.includes(r.trial+' · Method opened'))
  assert.doesNotMatch(methodOnly.join(' '),/Calculated ·/)
  // A help event uploaded after the first receipt must not rewrite its label.
  const untouched=assemblyNotes(db([row(k.scan.method,true,9),row(k.scan.first,first,1)]))
  assert.doesNotMatch(untouched.join(' '),/First response · Method opened/)
})

test('malformed records cannot introduce an answer, a score, a cross-term decision or a fictitious scanner',()=>{
  for(const input of [
    row(currentArticle,'AX-14-25-H-02'),row(currentArticle,123),row(currentArticle,'D1'),
    row(k.scan.method,false),row(k.drag.method,null),row(k.scan.method,'true'),
    row(k.scan.first,null),row(k.carry,null),row(k.verdict,null),
    row(k.scan.first,forecast),row(k.scan.first,{...first,estimate:'   '}),row(k.scan.first,{...first,help:0}),
    row(k.scan.rough,{...forecast,force:'1'.repeat(37)}),row(k.drag.rough,{...forecast,score:1}),
    row(k.carry,initialDesign),row(k.carry,{...carry,alternative:r.id}),row(k.design,{...carry,alternative:'B3'}),
    row(k.judge,{...judge,plan:'release'}),row(k.verdict,{...verdict,reason:''}),row(k.verdict,{...verdict,model:'yes'}),
    row(k.verdict,{...verdict,point:['within']}),row(k.defense,{...defense,reading:1}),
    row(k.defense,{...defense,action:'x'.repeat(1801)}),row(k.defense,[]),row(k.defense,'yes'),
    row(k.defense.replace('capstone2','capstone1'),defense),row(k.verdict.replace(':14:',':11:'),verdict),
    row(k.carry.replace('capstone1','capstone2'),carry),row(k.design.replace('ax1','ax2'),carry),
    row(k.carry.replace(r.id,'AX-01-20-L'),carry),row(k.scan.first+':score',first),
    row(k.scan.first.replace(r.id,'B3'),null),row(k.carry.replace('capstone1','capstone2'),null),
  ]){
    assert(!validPayload(input.key,input.value),input.key)
    assert(!transferable(input))
    assert.throws(()=>parseArchive(archive([row(k.scan.first,first),input])),/incomplete/)
  }
})

test('signed predictions accept equivalent units and distinguish a reversed reaction from a speed error',()=>{
  const f=forecastReadings(r,forecast)
  assert(f.forceOK&&f.estimateOK)
  assert.equal(entry('1.20e4',12000,'h'),'1.20e4 h')
  assert.equal(entry('12 h',12,'h'),'12 h')
  assert.equal(entry('0.012 mm',12,'µm'),'0.012 mm (12 µm)')
  assert.equal(entry('5 kg',undefined,'N'),'5 kg')
  assert(forecastReadings(r,{...forecast,force:'65 mm'}).fault)
  assert(forecastReadings(r,{...forecast,estimate:'−4 h'}).issue)
  const sign=forecastReadings(r,{...forecast,force:'65',estimate:String(r.lifeAH/8)})
  assert.match(sign.forceHint,/magnitude/)
  assert.match(sign.estimateHint,/eight times/)
  assert.match(forecastReadings(r,{...forecast,force:'−15 N'}).forceHint,/two tensions/)
  const t=solve(other.selection,'drag')
  assert(forecastReadings(t,{...forecast,force:'−68',estimate:'0.00641 mm'}).estimateOK)
  assert.match(forecastReadings(t,{...forecast,estimate:String(t.marginUm+6)}).estimateHint,/Reserve 6/)
  assert.match(forecastReadings(t,{...forecast,estimate:String(t.guardUm)}).estimateHint,/Subtract/)
  assert(forecastReadings(t,{...forecast,estimate:'7 N'}).issue)
})
test('a passing model alone never clears the changed duty',()=>{
  const claims:string[]=[]
  for(const base of options){
    const t=solve(base.selection,'drag'),o=observe(base.selection)
    if(allowable(t,o))claims.push(t.id)
    assert(!allowable(base,o))
    assert.match(disposition(base,o,judge),/Match the hardware/)
    const plan=disposition(t,o,{...judge,plan:'extend'})
    assert.match(plan,allowable(t,o)?/wider test is reasonable/:/Resolve the open/)
  }
  assert.deepEqual(claims,['AX-14-20-H','AX-14-25-L'])
})
