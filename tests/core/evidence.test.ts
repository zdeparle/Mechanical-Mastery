import {test} from 'node:test'
import assert from 'node:assert/strict'
import {grade,getItem} from '../../src/bank'
import type {Slot} from '../../src/bank'
import {DAY,dayAt,progress,reviewList,schedule,evidenceFor,summary,reviewSlot} from '../../src/core/study'
import type {Attempt} from '../../src/core/study'
const start=Date.UTC(2026,3,9,13)
const timer=(days=0,zone=0)=>({now:()=>start+days*DAY,day:(t:number)=>dayAt(t,zone)})
const id='06-03'
async function row(slot:Slot,d=0,extra:Partial<Attempt>={}):Promise<Attempt>{
  const item=await getItem(id,slot,Math.round(100*d))
  const at=start+d*DAY,ref=slot+':'+d
  return {at,id:ref,question:ref,try:1,item,day:dayAt(at,0),activity:'lesson',session:'s'+Math.floor(d),answer:item.key,hints:0,reveal:false,confidence:'',grade:grade(item,item.key),...extra}
}
test('a film, hints, revealed solutions, guesses and answer cycling do not establish independence',async()=>{
  const reveal=await row('apply',0,{reveal:true})
  const retry={...reveal,at:reveal.at+1,id:'r',reveal:false}
  const r=[reveal,retry,await row('apply',1,{hints:1}),await row('apply',2,{try:2}),await row('apply',3,{confidence:'guess'}),await row('concept')]
  assert.equal(progress(id,r,[{skill:id,kind:'film',at:start}],timer(20)).eligible.length,1)
  assert.equal(progress(id,r,[],timer()).state,'In progress')
  assert.equal(progress(id,[await row('apply'),await row('apply',1)],[],timer(8)).state,'In progress')
})
test('calendar review ladder, isolated flags and delayed unfamiliar application',async()=>{
  const r=[await row('concept'),await row('apply')]
  const check=(d:number)=>progress(id,[...r,...r],[],timer(d))
  assert.equal(check(0).state,'Independent')
  assert.equal(check(0).due,false)
  assert.equal(check(1).due,true)
  assert.equal(check(1).rows.length,2)
  for(const [d,next,task] of [[1,3,'mixed'],[3,7,'debug'],[7,14,'transfer'],[14,30,'exit'],[30,60,'diagnostic']] as const){
    if(d===7)assert.equal(reviewSlot(check(7)),'transfer')
    r.push(await row(task,d))
    assert.equal(check(d).due,false)
    assert.equal(check(d).dueDay,dayAt(start,0)+next)
    assert.equal(check(d).state,d<7?'Independent':'Retained')
  }
  assert.equal(summary(evidenceFor(r,[],timer(32))).transfer.correct,1)
})
test('same session and early travel across the date line do not award retention',async()=>{
  const r=[await row('apply'),await row('concept')]
  assert.equal(progress(id,[...r,await row('transfer',9,{session:'s0'})],[],timer(9)).state,'Independent')
  assert.equal(progress(id,[...r,await row('transfer',6.6)],[],timer(9)).state,'Independent')
  assert.equal(progress(id,r,[],timer(.1,-780)).due,true)
  assert.equal(progress(id,r,[],timer(.1,660)).due,false)
  assert.equal(progress(id,[...r,await row('transfer',7)],[],timer(7)).state,'Retained')
  const exposed=await row('transfer',1,{hints:1})
  assert.equal(progress(id,[...r,exposed,await row('transfer',8)],[],timer(9)).state,'Independent')
})
test('miss rebuilds one due date while preserving prior evidence and no invented diagnosis',async()=>{
  const miss={score:0,correct:false,status:'incorrect',feedback:'Recheck.',pattern:'scale'} as const
  const r=[await row('apply'),await row('concept'),await row('debug',1,{grade:miss})]
  const e=progress(id,r,[],timer(1))
  assert.equal(e.state,'Independent');assert.equal(e.patterns.length,0);assert.ok(e.repair)
  assert.equal(e.due,false)
  r.push(await row('mixed',1.1,{grade:miss}))
  assert.deepEqual(progress(id,r,[],timer(2)).patterns,['scale'])
  const book=evidenceFor(r,[],timer(20))
  const many=Object.fromEntries(Object.entries(book).map(([k,v])=>[k,{...v,due:true}]))
  assert.equal(reviewList(many).length,3)
  assert.equal(schedule(many,5,'build').reviews.length,1)
  assert.equal(schedule(many,30,'refresh').reviews.length,3)
})
