import test from 'node:test'
import assert from 'node:assert/strict'
import {parseArchive,type Entry} from '../../src/core/records'
import {weeks} from '../../src/degree/editions'
import {firstKey,practiceEntry} from '../../src/degree/first'
import {answerGuide,evaluate,fresh,printedResult,problemKey,type Work} from '../../src/degree/mark'
import {previous,type EarlierPrompt} from '../../src/degree/previous'
import earlier from '../../src/degree/earlier.json'

type Limit=[slot:string,retired:string,boundary:number,oldTolerance:number,alternate:string,excluded:string,
  beyondFloat:string,violates:(x:number)=>boolean]
const limits:Limit[]=[
  ['capstone1/01/1','fd3a006f237d',90,0.01,'1.5 min','90.005','90.0000000000000001',x=>36*x > 54*60],
  ['capstone1/05/2','d3695b876ded',62.5,0.001,'0.0625 m/s','62.5005','62.500000000000001',x=>x*.4 > 25],
  ['capstone1/08/4','48151ef1aab9',3,0.001,'0.003 mm','3.0005','3.0000000000000001',x=>9+6+2+x>20],
  ['capstone1/14/2','76fdfe06cca1',11,0.001,'0.011 mm','11.0005','11.0000000000000001',x=>15+12+8+18+10+6+x>80],
  ['capstone2/07/2','0d51d1eabebf',17.96,0.0001,'17960 ms','17.96005','17.9600000000000001',x=>x+.04>18],
  ['capstone2/07/4','2412b63a1a0b',1.73,0.0001,'3.114 Δ°F','1.73001','1.730000000000000001',x=>x+.12+.15>2],
  ['machine/02/1','2deb7789a2f8',2.5,0.002,'250%','2.501','2.5000000000000001',x=>40+48*x>160],
  ['machine/04/3','01c093f3dd5c',240,0.05,'240000 kPa','240.01','240.0000000000000001',x=>80/200+x/400>1],
  ['machine/06/3','39b2a19af8e1',3.6,0.005,'3600 N','3.601','3.6000000000000001',x=>x>.20*(4*6-.75*8)],
  ['machine/09/1','61612de42082',1000,0.5,'1 kN','999.75','999.9999999999999999',x=>3*.25*.04*x<30],
  ['mechanisms/09/4','13f849a7f776',30,0.02,'3 cm','29.99','29.9999999999999999',x=>.48828125*24**4>.2*x**4],
  ['mechanisms/10/4','c391f632ef82',1.25,0.005,'125%','1.251','1.2500000000000001',x=>x*(96/160+100/500)>1],
]
const archive:Record<string,EarlierPrompt>=earlier
function fields(slot:string){
  const [course,week,no]=slot.split('/')
  return {row:weeks.find(r=>r.course===course&&r.id===week)!,i:Number(no)-1}
}
function archived(slot:string,signature:string,submitted:string,reason:string){
  const {row,i}=fields(slot),key=problemKey(row,i),original=key.replace(/[a-f0-9]{12}$/,signature)
  assert.notEqual(original,key)
  assert(row.former?.[i+1].includes(signature))
  const old=archive[original]
  assert.equal(old.reason,reason)
  assert(!('value' in old||'correct' in old||'check' in old))
  const draft:Work={...fresh,entry:'Second attempt'}
  const records=parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[
    {key:original,value:draft,at:2,rev:'draft'},
    {key:firstKey(original),value:{submitted,first:'met'},at:1,rev:'receipt'}
  ]}))
  const db={entry:<T>(name:string)=>records.find(r=>r.key===name) as Entry<T>|undefined}
  assert.equal(practiceEntry(db,key),undefined)
  const oldAttempt=previous(db,key,row.former?.[i+1])
  assert.equal(oldAttempt.length,1)
  assert.deepEqual(oldAttempt[0].value,{...draft,submitted,first:'met',tries:1})
  return old
}
test('a design allowance must hold under direct substitution, including alternative units',async()=>{
  for(const [slot,signature,boundary,tolerance,alternate,excluded,near,violates] of limits){
    const {row,i}=fields(slot),q=(await row.read()).practice[i]
    assert(q.kind==='number',slot)
    assert.equal(q.value,boundary,slot)
    assert.equal(q.abs,0,slot)
    assert.match(answerGuide(q),/exact/,slot)
    assert.equal(violates(boundary),false,slot)
    assert.equal(violates(Number(excluded)),true,slot)
    for(const raw of [printedResult(q),alternate])assert.equal(evaluate(q,raw).state,'correct',slot+' '+raw)
    assert.equal(Number(near),boundary,slot)
    assert.equal(evaluate(q,near).state,'miss',slot)
    assert.match(evaluate(q,near).note,/last digit/,slot)
    assert(q.limitFeedback)
    const result=evaluate(q,excluded)
    assert.equal(result.state,'miss',slot)
    assert.equal(result.note,Number(excluded)<boundary?q.limitFeedback.below:q.limitFeedback.above,slot)
    assert.equal(evaluate({...q,abs:tolerance,context:undefined},excluded).state,'correct',slot)
    for(const slip of q.slips??[])assert.equal(evaluate(q,String(slip.value)).note,slip.feedback)
    const original=archived(slot,signature,excluded,'precision')
    assert.equal(original.prompt,q.prompt)
    if(slot==='mechanisms/10/4'){
      assert.equal(original.label,'Life multiplier')
      assert.equal(q.label,'Proportional load multiplier')
    }
  }
})
test('a repeating travel limit can be estimated without approving an overlong timer setting',async()=>{
  const slot='capstone1/10/3'
  const {row,i}=fields(slot),q=(await row.read()).practice[i]
  assert(q.kind==='number')
  assert.match(q.prompt,/decimal approximation/)
  assert.equal(evaluate(q,String(25/55)).state,'correct')
  assert.match(q.solution[0].text,/5\/11 ms/)
  const setting=Math.floor(25/55*1e4)/1e4
  assert(setting*55<25&&(setting+.0001)*55>25)
  assert.match(q.solution[1].text,/0\.4545 ms gives 24\.9975 µm.*0\.4546 ms, gives 25\.003 µm and exceeds the limit/)
  assert.match(archived(slot,'7708f95ae4dc','0.45455','prompt').prompt,/how long may an exposure last/)
})
