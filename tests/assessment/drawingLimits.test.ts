import test from 'node:test'
import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import {evaluate,answerGuide,convertedReading} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import type {Exercise} from '../../src/degree/types'
import {drawingProofs} from './drawingLimits'
import changes from './rotations.json'

test('each new drawing limit has an independent calculation at the actual tolerance boundary',()=>{
  const exact=changes.flatMap(r=>r.amendments.filter(v=>v.fields.includes('context')).map(v=>'exam/'+r.id+'/'+v.slot))
  assert.equal(exact.length,12)
  assert.deepEqual(exact.sort(),drawingProofs.map(p=>p.key).sort())
})
for(const {key,tier,limitNm,wrong,ok,reason} of drawingProofs){
  test(key+' · a nearby infeasible size is a miss on the new paper only',async()=>{
    const [,course,form,slot]=key.split('/')
    const delta=changes.find(r=>r.id===course+'/'+form)!
    const load=async(edition:string)=>{
      const {questions}=await papers.find(p=>p.edition===edition)!.read()
      const task=questions[Number(slot)-1].task
      assert(task.kind==='number')
      return task
    }
    const old=await load(delta.before),q=await load(delta.after)
    assert.equal(q.unit,tier===3?'μm':'mm')
    assert.equal(q.context,'length limit')
    assert.equal(q.abs,0)
    assert.equal(q.value,old.value)
    assert(answerGuide(q).includes('exact limit in '+q.unit))
    const scale=tier===3?1000:1_000_000
    assert.equal(q.value,limitNm/scale)
    const unsafe=Math.round(Number(wrong)*scale)
    assert(ok(limitNm)&&!ok(unsafe)&&!ok(limitNm+Math.sign(unsafe-limitNm)),reason)
    const attempt=wrong+' '+q.unit
    assert.equal(syntax(q,attempt),'')
    assert.equal(evaluate(old,attempt).state,'correct')
    assert.equal(evaluate(q,attempt).state,'miss',reason)
    assert.equal(evaluate(q,unsafe+' nm').state,'miss',reason)
    assert.equal(evaluate(q,limitNm+'.00000000000001 nm').state,'miss')
    for(const entry of [String(q.value),limitNm+' nm',limitNm+'e-6 mm',limitNm+'e-3 µm',limitNm+'e-9 m']){
      assert.equal(syntax(q,entry),'',entry)
      assert.equal(evaluate(q,entry).state,'correct',entry)
    }
    assert.equal(evaluate(q,limitNm+' Hz').state,'invalid')
    assert.equal(convertedReading(q,limitNm+' nm')?.reading,undefined)
  })
}
test('a repeating mistake can explain an error without relaxing the grade on an exact drawing',()=>{
  const q:Exercise={kind:'number',unit:'μm',value:40,abs:0,context:'length limit',label:'Gap',
    slips:[{value:160/3,feedback:'Use both sides of the gap.'}],prompt:'',check:'',solution:[],hint:''}
  assert.deepEqual(evaluate(q,'53.3333333333333 μm'),{state:'miss',note:'Use both sides of the gap.'})
  assert.equal(evaluate(q,'40.00000000000000000000000001 μm').state,'miss')
  assert.equal(evaluate(q,'4.0e-2 mm').state,'correct')
})
