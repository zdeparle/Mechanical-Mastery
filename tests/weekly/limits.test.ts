import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {labKey} from '../../src/degree/labs/record'
import {publicCopy} from '../../src/degree/labs/sequence'
import {pairedProblems} from '../../src/degree/connections/pairs'
import {extended,earlierCases} from '../../src/degree/extended'
import {recallSets} from '../../src/degree/returns'
import {problemKey,evaluate} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import {constraints} from './drawingDecisions'
import prior from './priorLimits.json'
import retired from '../../src/degree/recall/archive/earlier.json'
import old from '../../src/degree/earlier.json'
import type {EarlierPrompt} from '../../src/degree/previous'
import type {Exercise} from '../../src/degree/types'

const records:Record<string,string>=prior
const earlier:Record<string,EarlierPrompt>=old
async function item(key:string){
  const [kind,course,place,position]=key.split('/'),index=Number(position)-1
  const [week,part]=place.split('-')
  const original=records[key]
  let task:Exercise
  if(kind==='paired'){
    const row=pairedProblems.find(r=>r.to===course&&'from-'+r.from===place)!
    task=(await row.read())[index===0?'recall':'apply']
  }else if(kind==='extended'){
    assert(part==='main'||part==='transfer')
    const now=extended.find(r=>r.course===course&&r.week===week)!
    const then=earlierCases.find(r=>r.course===course&&r.week===week&&r.edition===original)!
    assert.notEqual(now.edition,then.edition)
    task=(await now.read())[part].tasks[index]
    const first=(await then.read())[part].tasks[index]
    assert.equal(task.prompt,first.prompt,key)
    if(course==='graphics'){
      for(const answer of ['24.04995 mm','24.05005 mm']){
        assert.equal(evaluate(first,answer).state,'correct')
        assert.equal(evaluate(task,answer).state,'miss')
      }
    }else{
      assert.equal(evaluate(first,'2 attempts').state,'correct')
      assert.equal(evaluate(task,'2 attempts').state,'invalid')
    }
  }else if(kind==='weekly'||kind==='data'){
    let slot:string
    if(kind==='weekly'){
      const row=weeks.find(r=>r.course===course&&r.id===week)!
      task=(await row.read()).practice[index]
      slot=problemKey(row,index)
      assert(row.former?.[index+1].some(v=>original.endsWith(v)),key)
    }else{
      const row=investigations.find(r=>r.course===course&&r.week===week)!
      task=publicCopy(row,await row.read()).tasks[index]
      slot=labKey(row,('q'+position) as 'q1'|'q2'|'q3'|'q4'|'q5')
      assert(row.former?.[index+1].some(v=>original.includes(v)),key)
    }
    assert.notEqual(original,slot)
    if(key==='weekly/capstone2/04/4'){
      const beforeClarification='coursework:capstone2:04:q4-43fa25c13bc9'
      const row=weeks.find(r=>r.course===course&&r.id===week)!
      assert(row.former?.[index+1].includes(beforeClarification.split('-')[1]))
      assert.equal(earlier[beforeClarification].reason,'prompt')
      assert.equal(earlier[original].prompt,earlier[beforeClarification].prompt)
      assert.equal(task.prompt,earlier[original].prompt.replace(
        'what measured error magnitude can still be accepted against 80 µm?',
        'what is the largest measured error magnitude that can be accepted against an 80 µm limit?'))
    }else assert.equal(earlier[original].prompt,task.prompt,key)
    assert(!earlier[slot])
  }else{
    assert.equal(kind,'recall')
    const set=recallSets.find(s=>s.course===course)!
    const topic=set.items[Number(week)-1]
    assert(topic.prior?.includes(original)&&topic.edition!==original,key)
    const prior=retired.find(t=>t.edition===original)!
    assert.equal(prior.anchor,topic.anchor)
    task=(await set.read())[Number(week)-1].checks[index]
    assert.equal(prior.checks[index].prompt,task.prompt,key)
  }
  assert(task.kind==='number',key)
  return task
}

test('drawing, clearance and inspection boundaries follow the constraints to the nanometer',async()=>{
  assert.equal(constraints.length,28)
  for(const {key,tier,limitNm,wrong,ok,reason} of constraints){
    const q=await item(key)
    assert.equal(q.context,'length limit',key)
    assert.equal(q.unit,tier===3?'μm':'mm',key)
    const scale=tier===3?1000:1e6
    assert.equal(q.value,limitNm/scale,key)
    const unsafe=Math.round(Number(wrong)*scale)
    assert(ok(limitNm)&&!ok(unsafe)&&!ok(limitNm+Math.sign(unsafe-limitNm)),reason)
    for(const entry of [String(q.value),limitNm+' nm',limitNm+'e-3 µm',limitNm+'e-6 mm']){
      assert.equal(syntax(q,entry),'',key)
      assert.equal(evaluate(q,entry).state,'correct',key)
    }
    assert.equal(evaluate(q,wrong+' '+q.unit).state,'miss',reason)
    assert.equal(evaluate(q,limitNm+'.0000000000000001 nm').state,'miss',key)
    for(const slip of q.slips??[]){
      assert.deepEqual(evaluate(q,slip.value+' '+q.unit),{state:'miss',note:slip.feedback},key)
    }
  }
})
const roundedFields=[
    ['weekly/statistics/04/5','0.607','0.606'],
    ['weekly/measure/06/5','12.403 mV','12.404 mV'],
    ['weekly/practice/13/3','88.27%','88.26%'],
    ['data/computing/13/1','7.614 s/part','7.615 s/part'],
    ['data/fea/10/3','100.00033 μm','100.00034 μm']
  ]
const countFields=[
    ['weekly/chemistry/14/1','atoms per conventional cell'],
    ['weekly/graphics/05/1','independent rigid-body motions'],
    ['weekly/graphics/11/1','independent motions'],
    ['weekly/mechanisms/01/2','binary revolute joints'],
    ['weekly/statistics/06/5','independent observations'],
    ['weekly/measure/13/1','complete pairs'],
    ['weekly/machine/01/4','load cycles per year'],
    ['weekly/machine/13/2','complete unit missions'],
    ['weekly/manufacture/07/4','complete cuts'],
    ['data/graphics/06/3','guaranteed pairs'],
    ['recall/practice/14/1','accepted parts per year'],
    ['extended/capstone1/07-main/3','failed attempts']
  ]
test('rounding at the requested precision never awards two neighboring values',async()=>{
  for(const [key,rounded,neighbor] of roundedFields){
    const q=await item(key)
    for(const correct of [rounded,String(q.value)])assert.equal(evaluate(q,correct).state,'correct',key)
    assert.equal(evaluate(q,neighbor).state,'miss',key)
  }
})
test('the count answers accept the object named in the prompt and reject a fractional object',async()=>{
  for(const [key,unit] of countFields){
    const q=await item(key)
    assert.equal(evaluate(q,q.value+' '+unit).state,'correct',key)
    assert.equal(evaluate(q,q.value+'.000000000000000001 '+unit).state,'miss',key)
    assert.equal(evaluate(q,q.value+'%').state,'invalid',key)
  }
})
test('each new reporting rule keeps a route to the previous answer',()=>{
  const keys=[...constraints.map(c=>c.key),...roundedFields.map(([k])=>k),...countFields.map(([k])=>k)]
  const oldKeys=keys.filter(key=>!key.startsWith('paired/'))
  assert.deepEqual([...new Set(oldKeys)].sort(),Object.keys(records).sort())
})
