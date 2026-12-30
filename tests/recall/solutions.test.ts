import {test} from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'
import {evaluate} from '../../src/degree/mark'
import {physicalReference} from '../weekly/physicalReference'
import {recallSets} from '../../src/degree/returns'
import type {Proof} from './proof/common'
import {readFileSync} from 'node:fs'

const simple=(s:string)=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
test('fresh return problems differ from the weekly work and agree with independent calculations',async()=>{
const known=new Set<string>()
const index=readFileSync('src/degree/returns.ts','utf8')
assert.deepEqual(new Set(recallSets.map(s=>s.course)),new Set(weeks.map(r=>r.course)))
assert.equal(recallSets.reduce((n,s)=>n+s.items.length,0),weeks.length)
for(const {course:id,read,items} of recallSets){
  const bank=await read()
  const proof:Proof[]=(await import('./proof/'+id+'.ts')).default
  assert.equal(bank.length,14,id)
  assert.equal(items.length,14,id)
  for(const pair of bank){
    assert(!index.includes(pair.objective))
    for(const q of pair.checks)assert(!index.includes(q.prompt))
  }
  assert.equal(proof.length,bank.length,id)
  const local=weeks.filter(w=>w.course===id)
  const previous=new Set<string>()
  for(const p of papers.filter(p=>p.course===id))for(const q of (await p.read()).questions)previous.add(simple(q.task.prompt))
  let i=0
  for(const r of bank){
    const tag=id+'/'+r.week, saved=proof[i++]
    assert.equal(r.week,String(i).padStart(2,'0'),tag)
    const w=await local.find(w=>w.id===r.week)!.read()
    assert.ok(w.practice[r.anchor-1],tag+' bad practice anchor')
    for(const q of [...w.practice,...w.worked])previous.add(simple(q.prompt))
    assert.ok(r.objective.length>15&&saved.reason.length>18,tag)
    assert.deepEqual(r.checks.map(q=>q.kind).sort(),['choice','number'],tag)
    for(const q of r.checks){
      const prompt=simple(q.prompt)
      assert.ok(!known.has(prompt)&&!previous.has(prompt),tag+' duplicate '+q.prompt)
      known.add(prompt)
      assert.ok(q.check&&q.hint&&q.prompt&&q.solution.length>=2&&q.solution.every(s=>s.text.length>8),tag)
      for(const s of [q,...q.solution])if(s.math)katex.renderToString(s.math,{throwOnError:true,strict:'error',displayMode:true,trust:false})
      assert.equal(evaluate(q,'').state,'invalid',tag)
      if(q.kind==='number'){
        assert.ok((q.discrete||q.context==='length limit'||q.context==='specified limit'?q.abs===0:q.abs>0)&&Number.isFinite(q.value)&&q.label,tag)
        assert.equal(q.slips?.length,1,tag)
        const slip=q.slips![0]
        for(const [a,b,expected] of [[saved.answer,q.value,'correct'],[saved.slip,slip.value,'miss']] as const){
          assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=Math.max(1e-10*Math.max(Math.abs(a),Math.abs(b)),1e-6*q.abs),tag+' computed '+a+' vs key '+b)
          const actual:number=expected==='correct'?physicalReference(q,a):a
          for(const x of [String(actual),String(actual)+' '+q.unit]){
            const result=evaluate(q,x)
            assert.equal(result.state,expected,tag+' '+x+' '+result.note)
            assert.equal(result.note,expected==='correct'?q.check:slip.feedback,tag)
          }
        }
        assert.ok(Math.abs(q.value-slip.value)>2*q.abs,tag)
      }else{
        assert.equal(q.correct,saved.pick,tag+' '+saved.reason)
        assert.ok(q.options[q.correct]&&q.options.length===3&&new Set(q.options.map(o=>o.text)).size===3,tag)
        for(const [j,o] of q.options.entries()){
          assert.ok(o.text&&o.feedback,tag)
          assert.deepEqual(evaluate(q,String(j)),{state:j===saved.pick?'correct':'miss',note:o.feedback},tag)
        }
      }
    }
  }
  assert.equal(i,14,id)
}
})

test('a torque record integrates to angular impulse, with explicit separators for metre-seconds',async()=>{
  const course=recallSets.find(c=>c.course==='computing')!
  const row=(await course.read())[6]
  const task=row.checks.find(q=>q.kind==='number')!
  assert.equal(task.unit,'N·m·s')
  for(const text of ['0.52 N m s','0.52 kg·m²/s','0.52 J·s','520 N·mm·s','0.00052 kN·m·s','520000 kg·mm²/s']){
    assert.equal(evaluate(task,text).state,'correct',text)
  }
  for(const text of ['0.52 N·m','0.52 J','520 Nms','0.52 N·s','0.52 N·m·s/rad']){
    assert.equal(evaluate(task,text).state,'invalid',text)
  }
  const impulse=(await weeks.find(r=>r.course==='calc2'&&r.id==='01')!.read()).practice[2]
  assert.equal(evaluate(impulse,'3957 Nms').state,'correct')
  assert.equal(evaluate(impulse,'3.957 N·m·s').state,'invalid')
})
