import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {papers} from '../../src/degree/papers'
import {extended} from '../../src/degree/extended'
import {readiness} from '../../src/degree/readiness'
import {recallSets} from '../../src/degree/returns'
import {answerGuide,evaluate,fresh,record} from '../../src/degree/mark'
import {exactKey} from '../../src/degree/discrete'
import {syntax} from '../../src/degree/paper'
import type {Exercise} from '../../src/degree/types'
import {counts} from './integerProof'

type Numeric=Extract<Exercise,{kind:'number'}>
const fields=new Map<string,Numeric>()
function inspect(key:string,task:Exercise){
  if(task.kind!=='number'||!task.discrete)return
  assert(!fields.has(key))
  fields.set(key,task)
}
for(const r of weeks)(await r.read()).practice.forEach((q,i)=>inspect(r.course+'/'+r.id+'#'+(i+1),q))
for(const r of investigations)(await r.read()).tasks.forEach((q,i)=>inspect('labs/'+r.course+'/'+r.week+'#'+(i+1),q))
for(const p of papers.filter(p=>p.current))(await p.read()).questions.forEach(({task},i)=>inspect('assess/'+p.course+'/'+p.id+'#'+(i+1),task))
for(const r of extended){
  const problem=await r.read()
  for(const side of ['main','transfer'] as const)problem[side].tasks.forEach((q,i)=>inspect('cases/'+r.course+'/'+r.week+'#'+side+(i+1),q))
}
for(const r of readiness)(await r.read()).forEach(({checks},i)=>checks.forEach((q,j)=>inspect('entry/'+r.course+'#'+(i+1)+(j?'b':'a'),q)))
for(const r of recallSets)(await r.read()).forEach(({checks,week})=>checks.forEach((q,j)=>inspect('recall/'+r.course+'#'+week+(j?'b':'a'),q)))

test('every exact answer agrees with a separate calculation at the native scale',()=>{
  assert.equal(counts.size,164)
  assert.deepEqual([...fields.keys()].sort(),[...counts.keys()].sort())
  for(const [key,q] of fields){
    const n=counts.get(key)!
    const rule=q.discrete!
    assert.equal(exactKey(q),BigInt(n),key)
    assert.equal(q.abs,0)
    assert.equal(q.rel??0,0)
    const valid=[String(q.value),q.value+' '+q.unit]
    if(rule==='milliseconds'&&q.unitWords==='v1')valid.push(n+' milliseconds',n*1000+' microseconds')
    const invalid=[n+' strain',n+' bolts',n+(rule==='millimeters'?' mm²':' mm')]
    if(rule==='milliseconds')valid.push(n*1e3+' μs',n/1e3+' s')
    if(rule==='millimeters')valid.push(n*1e3+' μm',n/1e3+' m')
    if(rule==='ten-square-mm')valid.push(n/10+' cm²',n*1e7+' μm²')
    const wrong=[String(q.value+1),String(q.value-1)]
    if(typeof rule==='object'){
      valid.push(n+'.000',n+'e0',...rule.count.map(word=>n+' '+word))
      if(!rule.count.includes('teeth'))invalid.push(n+' teeth')
      invalid.push(n*100+'%',n+' ratio')
    }
    if(rule==='seconds')valid.push(n*1000+' ms',n*1e9+' ns')
    if(rule==='ratio')valid.push(n*100+'%',n+' ratio',n*100+' percent')
    if(rule==='bytes')valid.push(n+' B',n*8+' bits',n/1000+' kB')
    if(rule==='millions')valid.push(n+' samples',n/1e6+' million samples',n/1e6+' Msamples')
    if(rule!=='ratio')invalid.push(q.value*100+'%')
    const field=new Proxy(q,{get(t,p){
      if(!['unit','kind','discrete','unitWords'].includes(String(p)))throw Error('Preflight read '+String(p))
      return Reflect.get(t,p)
    }})
    for(const entry of valid){
      assert.equal(syntax(field,entry),'',key+' '+entry)
      assert.equal(evaluate(q,entry).state,'correct',key+' '+entry)
    }
    for(const entry of invalid){
      assert(syntax(field,entry),key+' '+entry)
      assert.equal(evaluate(q,entry).state,'invalid',key+' '+entry)
      assert.equal(record(fresh,evaluate(q,entry)),fresh)
    }
    for(const entry of wrong)assert.equal(evaluate(q,entry).state,'miss',key+' '+entry)
    const tail=String(q.value)+(String(q.value).includes('.')?'':'.')+'000000000000000000001'
    assert.equal(Number(tail)===q.value||!q.value,true)
    assert(syntax(field,tail),key)
    assert.equal(evaluate(q,tail).state,'miss',key)
    assert(!answerGuide(q).includes('±'))
    for(const s of q.slips??[])assert.deepEqual(evaluate(q,String(s.value)),{state:'miss',note:s.feedback},key)
  }
})

test('small deficits and proposed fractional counts receive no credit even with valid units',()=>{
  for(const [key,text] of [
    ['calc2/05#4','7.999 panels'],['machine/01#4','1440001 cycles'],
    ['assess/manufacture/final-a#20','148.99'],['assess/capstone1/final-b#11','796799 bits'],
    ['assess/computing/final-b#9','6.999 s'],['assess/machine/final-b#14','899.9%'],
    ['capstone1/02#2','23.9999'],['assess/physics2/final-b#3','25000000000.5 electrons']
  ]){
    const q=fields.get(key)!
    assert(q,key)
    assert.equal(evaluate(q,text).state,'miss',key+' '+text)
  }
  const zero=[...fields.values()].find(q=>q.value===0)!
  assert.equal(evaluate(zero,'0e99999999999999999').state,'correct')
  assert.equal(evaluate(zero,'1e-99999999999999999').state,'invalid')
  assert.equal(evaluate(zero,'0'.repeat(101)).state,'invalid')
})

test('a logarithmic measure and a teaching currency keep their own units and tolerances',async()=>{
  const weekly=await weeks.find(w=>w.course==='chemistry'&&w.id==='11')!.read()
  const task=weekly.practice[0]
  assert.equal(evaluate(task,'3.602 pH').state,'correct')
  assert.equal(evaluate(task,'360.2%').state,'invalid')
  const cost=(await extended.find(e=>e.course==='practice'&&e.week==='14')!.read()).main.tasks[2]
  assert.equal(evaluate(cost,'250 cost units').state,'correct')
  for(const e of ['250 USD','25000%','250 cost units/year'])assert.equal(evaluate(cost,e).state,'invalid')
})
