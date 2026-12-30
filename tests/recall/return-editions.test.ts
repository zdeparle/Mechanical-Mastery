import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readiness} from '../../src/degree/readiness'
import {recallSets} from '../../src/degree/returns'
import retiredEntry from '../../src/degree/entry/archive/earlier.json' with {type:'json'}
import retiredReturn from '../../src/degree/recall/archive/earlier.json' with {type:'json'}
import {answerGuide,evaluate,printedResult} from '../../src/degree/mark'
import type {Exercise} from '../../src/degree/types'
import revisions from './return-editions.json' with {type:'json'}
import limits from './return-limits.json' with {type:'json'}

test('a revised pair has its own edition and the previous two questions remain together',()=>{
  const ids=new Set<string>()
  for(const [pair,{old,next,edits}] of Object.entries(revisions)){
    const [course,num]=pair.split('/')
    assert.match(pair,/^[a-z0-9]+\/(?:E[123]|0[1-9]|1[0-4])$/)
    assert.notEqual(old,next,pair)
    assert(!ids.has(old)&&!ids.has(next)&&edits.length,pair)
    ids.add(old)
    ids.add(next)
    if(num.startsWith('E')){
      const index=Number(num.slice(1))-1
      const current=readiness.find(r=>r.course===course)!.skills[index]
      assert.equal(current.edition,next,pair)
      const earlier=retiredEntry.filter(r=>r.course===course&&r.index===index&&r.edition===old)
      assert.equal(earlier.length,1,pair)
      assert.equal(earlier[0].checks.length,2,pair)
    }else{
      const current=recallSets.find(r=>r.course===course)!.items.find(t=>t.week===num)!
      assert.equal(current.edition,next,pair)
      assert(current.prior?.includes(old),pair)
      const earlier=retiredReturn.filter(r=>r.course===course&&r.week===num&&r.edition===old)
      assert.equal(earlier.length,1,pair)
      assert.equal(earlier[0].anchor,current.anchor,pair)
      assert.equal(earlier[0].checks.length,2,pair)
    }
  }
})

test('a measured estimate and a hard design requirement get different marking rules on both visits',async()=>{
  const problems=new Map<string,Exercise>()
  for(const row of readiness){
    for(const [i,skill] of (await row.read()).entries()){
      for(const [j,q] of skill.checks.entries())problems.set(row.course+'/E'+(i+1)+(j?'b':'a'),q)
    }
  }
  for(const set of recallSets){
    for(const {week,checks} of await set.read()){
      for(const [j,q] of checks.entries())problems.set(set.course+'/'+week+(j?'b':'a'),q)
    }
  }
  assert.equal(problems.size,1156)
  const authored=[...problems].filter(([,q])=>q.kind==='number'&&q.limitFeedback).map(([id])=>id).sort()
  assert.deepEqual(authored,Object.keys(limits).sort())
  const notes=new Set<string>()
  for(const [id,item] of Object.entries(limits)){
    const q=problems.get(id)
    assert(q?.kind==='number'&&q.limitFeedback,id)
    assert(q.context==='specified limit'||q.context==='length limit',id)
    assert.equal(q.value,item.value,id)
    assert.equal(q.unit,item.unit,id)
    assert.equal(q.abs,0,id)
    assert(!q.rel,id)
    assert.match(answerGuide(q),/exact/,id)
    assert(item.alternate.length,id)
    for(const entry of [String(item.value),printedResult(q),...item.alternate]){
      assert.deepEqual(evaluate(q,entry),{state:'correct',note:q.check},id+' '+entry)
    }
    for(const [entry,note] of [[item.lower,q.limitFeedback.below],[item.upper,q.limitFeedback.above]]){
      assert.deepEqual(evaluate(q,entry),{state:'miss',note},id+' '+entry)
      assert(!notes.has(note),id+' reused advice')
      notes.add(note)
    }
    // This decimal agrees in binary arithmetic. The typed last digit still matters.
    const hidden=evaluate(q,item.hidden)
    assert.equal(hidden.state,'miss',id)
    assert.match(hidden.note,/last digit/,id)
    for(const s of q.slips??[]){
      assert.deepEqual(evaluate(q,String(s.value)),{state:'miss',note:s.feedback},id)
    }
  }
})
