import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupId,slots,type Item} from '../../src/bank'
import {skills} from '../../src/course/catalog'
import {probeFor} from '../../src/course/coach'
import {sameResponse} from '../../src/core/exposure'
import {assemble,canPreferRecheck} from '../../src/core/sheets'
import {withPrior} from '../../src/core/study'
import {casebook,direct,recheckPlan,recheckSlots,relation} from '../../src/recovery'
import {matchingRule,sameError} from '../../src/recovery/decisions'
import {answer,at,record} from './examples'

const ordinary=(q:Item)=>recheckSlots.some(slot=>slot===q.slot)

// Distinguish the displayed problem from a choice shuffle or another
// occurrence of the very same data. Keep every distinct set of readings.
async function scenarios(skill:string,protectedOnly:boolean) {
  const seen=new Map<string,Item>()
  for(const slot of slots){
    if(recheckSlots.some(s=>s===slot)===protectedOnly)continue
    for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++){
      const q=await getItem(skill,slot,seed,form)
      const key=scenarioId(q)
      if(!seen.has(key))seen.set(key,q)
    }
  }
  return [...seen.values()]
}

test('every specified assessment miss gets a fresh check and another after the same mistake recurs',async t=>{
  let examples=0,positions=0,deliveries=0
  for(const {id} of skills)for(const source of await scenarios(id,true)){
    examples++
    for(const [error] of source.errors.entries()){
      const label=source.id+' '+source.form+' seed '+source.seed+' error '+error
      const initial=answer(source,0,{error,confidence:'sure'})
      const history=[initial]
      positions++
      for(const turn of [1,2]){
        const entries=casebook(record(history)).filter(e=>e.a.id===initial.id)
        assert.equal(entries.length,1,label)
        assert.equal(entries[0].status,'open',label)
        if(turn===2)assert.equal(entries[0].repeated?.id,history[1].id,label)
        const selection=await recheckPlan(entries,history)
        assert.ok(selection,label)
        assert.equal(selection.picks[0].relation,'step',label)
        assert.equal(selection.picks[0].exposure,undefined,label)
        const sheet=await assemble(selection.plan,history,'attempt-'+turn,at(turn))
        const target=sheet.questions[0].item
        assert.ok(ordinary(target),label)
        assert.equal(target.skill,id,label)
        assert.equal(relation(initial,target),'step',label)
        assert.ok(!source.application||target.application,label)
        for(const past of history){
          assert.notEqual(scenarioId(target),scenarioId(past.item),label)
          assert.ok(!sameResponse(target,past.item),label)
        }
        const rule=matchingRule(initial,target)
        assert.ok(rule,label)
        const again=answer(target,turn,{answer:rule.answer,activity:'repair',confidence:'sure'})
        assert.ok(!again.grade.correct&&sameError(initial,again),label)
        assert.equal(again.grade.feedback,rule.clue,label)
        assert.equal(again.grade.pattern,rule.pattern,label)
        const response=turn===1?again:answer(target,turn,{activity:'repair'})
        history.push(withPrior(response,history))
        deliveries++
      }
      const entry=casebook(record(history)).find(e=>e.a.id===initial.id)!
      assert.equal(entry.status,'checked',label)
      assert.equal(entry.success?.id,history[2].id,label)
    }
  }
  // Two additional coil records and two additional reference shifts.
  assert.equal(examples,1031)
  assert.equal(positions,2590)
  assert.equal(deliveries,2*positions)
  t.diagnostic(examples+' protected scenarios, '+positions+' authored misses and '+deliveries+' actual notebook deliveries')
})

test('each distinct practice error also has a reachable fresh counterpart in its skill',async t=>{
  let examples=0,positions=0
  for(const {id} of skills){
    const pool=await scenarios(id,false)
    examples+=pool.length
    for(const source of pool)for(const [error] of source.errors.entries()){
      const miss=answer(source,0,{error})
      const found=pool.some(target=>{
        if(!canPreferRecheck(target,[miss])||!direct(relation(miss,target)))return false
        if(!miss.grade.pattern)return setupId(source)===setupId(target)&&source.kind===target.kind
        const rule=matchingRule(miss,target)
        if(!rule)return false
        const comparison=grade(target,rule.answer)
        return !comparison.correct&&comparison.pattern===rule.pattern&&comparison.feedback===rule.clue
      })
      assert.ok(found,source.id+' '+source.form+' seed '+source.seed+' error '+error)
      positions++
    }
  }
  assert.equal(examples,1642)
  // Each of the three failed-meter runs adds checks for the cycle count
  // and the unmetered inlet balance.
  // Six practice decisions add one error on each of two forms.
  // Nine paired applications and one added signed trace keep old
  // assignments reachable while checking the revised calculations.
  assert.equal(positions,4380)
  t.diagnostic(examples+' practice scenarios and '+positions+' authored misses')
})

test('a missing inlet meter distinguishes five wrong decisions across two independent runs',async()=>{
  const before=await getItem('09-04','transfer',1),after=await getItem('09-04','transfer',3)
  assert.equal(before.errors.length,5)
  assert.notEqual(scenarioId(before),scenarioId(after))
  const comparisons:Record<string,string>={'cycle-count':'200 J','energy-balance':'600 J',heat:'90 J'}
  for(const [i,error] of before.errors.entries()){
    const source=answer(before,0,{error:i})
    const coach=await probeFor(source)
    if(error.pattern&&Object.hasOwn(comparisons,error.pattern)){
      assert.equal(coach?.topic,error.pattern)
      assert.equal(coach?.right,comparisons[error.pattern])
    }
    assert.equal(matchingRule(source,after)?.pattern,error.pattern)
    assert.ok(direct(relation(source,after)))
    for(const [j] of after.errors.entries()){
      assert.equal(sameError(source,answer(after,2,{error:j})),i===j)
    }
  }
})
