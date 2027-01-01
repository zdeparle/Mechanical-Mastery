import assert from 'node:assert/strict'
import test from 'node:test'
import {earlierDelivery} from '../bank/previous-workshop'
import {getItem,grade,setupId,scenarioId,type Item,type Slot} from '../../src/bank'
import {parseArchive} from '../../src/core/records'
import {assemble,canPreferRecheck,familiarAnswer} from '../../src/core/sheets'
import {withPrior,type Attempt} from '../../src/core/study'
import {casebook,direct,recheckPlan,relation} from '../../src/recovery'
import {decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {connection} from '../../src/recovery/connections'
import {taskTitle} from '../../src/recovery/steps'
import {answer,at,record} from './examples'

const branches=[
  ['01-03','test1','exit','sketch'],
  ['02-03','test1','apply','vector'],
  ['03-01','test2','exit','number'],
  ['04-01','test2','exit','vector'],
  ['07-01','test2','exit','vector'],
  ['08-03','test2','apply','design'],
  ['10-02','test1','mixed','vector'],
  ['10-04','test2','apply','design'],
  ['11-02','test2','exit','design'],
] as const

async function pool(skill:string,slot:Slot){
  const items:Item[]=[]
  for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++)
    items.push(await getItem(skill,slot,seed,form))
  return items
}
const position=(q:Item,i:number)=>JSON.stringify([setupId(q),q.kind,q.errors[i].pattern,i])
async function issue(a:Attempt){
  const request=await recheckPlan(casebook(record([a])),[a])
  assert.ok(request)
  const {plan,picks}=request
  assert.equal(plan.kind,'repair')
  assert.equal(plan.timed,false)
  assert.doesNotMatch(JSON.stringify(request),/"(answer|key|solution|hints|stem|errors|figure)"\s*:/)
  const item=(await assemble(plan,[a],'repair',at(1))).questions[0].item
  assert.equal(picks[0].label,taskTitle(item))
  assert.equal(picks[0].seconds,item.seconds)
  assert.equal(picks[0].relation,relation(a,item))
  assert.equal(item.application,true)
  assert.ok(canPreferRecheck(item,[a]))
  assert.ok(!familiarAnswer(item,[a]))
  assert.notEqual(scenarioId(item),scenarioId(a.item))
  const solved=answer(item,1,{activity:'repair'})
  assert.equal(casebook(record([a,solved]))[0].status,'checked')
  for(const assist of [{hints:1},{try:2},{confidence:'guess' as const},{prior:'question' as const}]){
    assert.equal(casebook(record([a,{...solved,...assist}]))[0].status,'open')
  }
  return {plan,item,pick:picks[0]}
}

test('all 42 original and revised chapter decisions reach a question that demands the same construction or calculation',async t=>{
  let deliveries=0,pairs=0
  const positions=new Set<string>()
  for(const [skill,source,slot,kind] of branches){
    const current=await pool(skill,source)
    const sealed=skill==='11-02'?[...current,...current.map(q=>earlierDelivery('11-02-test2',q.form,q.seed))]:current
    const ordinary=await pool(skill,slot)
    for(const original of sealed)for(const [i,error] of original.errors.entries()){
      const branch=original.id==='11-02-test2'&&original.revision===2?'workshop':'alternate'
      const candidates=ordinary.filter(q=>q.setup===branch)
      assert.equal(candidates.length,branch==='workshop'?8:16)
      positions.add(position(original,i))
      const a=answer(original,0,{error:i})
      const {plan,item,pick}=await issue(a)
      assert.equal(pick.relation,'step')
      assert.equal(pick.novelty,'setup')
      assert.ok(pick.why.includes(connection(original,item)!))
      assert.deepEqual(plan.items[0].recheck,{seed:item.seed,form:item.form})
      assert.equal(item.slot,slot)
      assert.equal(item.kind,kind)
      assert.equal(item.setup,branch)
      assert.equal(a.grade.pattern,error.pattern)
      assert.ok(!direct(relation(a,ordinary[0])))
      for(const candidate of candidates){
        const rule=matchingRule(a,candidate)
        assert.ok(rule)
        const later=answer(candidate,1,{answer:rule.answer})
        assert.ok(sameError(a,later))
        assert.equal(later.grade.feedback,rule.clue)
        assert.deepEqual(decisionFor(original,error),decisionFor(candidate,rule))
        assert.equal(relation(a,candidate),'step')
        for(const other of candidate.errors)if(other!==rule)
          assert.ok(!sameError(a,answer(candidate,1,{answer:other.answer})))
        pairs++
      }
      deliveries++
    }
  }
  assert.equal(deliveries,840)
  assert.equal(positions.size,42)
  assert.equal(pairs,12480)
  t.diagnostic(deliveries+' reserved misses delivered a practice problem, '+pairs+' independent error pair checks')
})

test('all eighteen new practice error positions can themselves be checked on a second independent response',async()=>{
  let count=0
  const positions=new Set<string>()
  for(const [skill,,slot] of branches){
    const targets=(await pool(skill,slot)).filter(q=>q.setup==='alternate')
    for(const original of targets)for(const [i] of original.errors.entries()){
      positions.add(position(original,i))
      const a=answer(original,0,{error:i})
      const {item,pick}=await issue(a)
      assert.equal(pick.relation,'task')
      assert.equal(pick.novelty,'variant')
      assert.equal(setupId(item),setupId(original))
      assert.ok(!grade(item,original.key).correct)
      assert.ok(!grade(original,item.key).correct)
      count++
    }
  }
  assert.equal(positions.size,18)
  assert.equal(count,288)
})

test('an ordering mistake gets a new control interface and never a shorter procedure for credit',async()=>{
  let shorter=0,longer=0
  const items=await pool('02-04','mixed')
  const first=items[0]
  for(const original of items){
    if(original.kind!=='order')continue
    const a=answer(original,0,{error:0})
    assert.equal(a.grade.pattern,undefined)
    const {item,pick}=await issue(a)
    assert.equal(pick.relation,'task')
    assert.equal(pick.novelty,'variant')
    assert.ok(item.kind==='order')
    assert.equal(item.choices.length,5)
    if(original.choices.length===4){
      shorter++
      assert.equal(relation(a,item),'task')
    }else{
      longer++
      assert.equal(relation(a,first),'related')
      assert.equal(casebook(record([a,answer(first,1)]))[0].status,'open')
      assert.ok(original.stem.includes('export')!==item.stem.includes('export'))
    }
  }
  // Two repeated four-step deliveries now have a separate workshop.
  // The two five-step procedures retain every scheduled occurrence.
  assert.equal(shorter,10)
  assert.equal(longer,8)
})

test('both archive schemas grade old questions from their snapshots and preserve the original family boundary',async()=>{
  for(const [skill,,slot] of branches)for(const form of ['A','B'] as const){
    const original=await getItem(skill,slot,0,form)
    const replacement=await getItem(skill,slot,2,form)
    const old:Partial<Item>={...original,version:1,seed:2}
    delete old.setup
    delete old.purpose
    delete old.difficulty
    const past=answer(old as Item,0)
    const repeated=answer(original,1)
    const later=answer(replacement,2)
    assert.equal(replacement.id,past.item.id)
    assert.notEqual(setupId(replacement),setupId(past.item))
    assert.notEqual(replacement.kind,past.item.kind)
    for(const schema of [1,2]){
      const entries=[past,later].map(a=>({key:'answer:'+a.id,rev:a.id,at:a.at,value:a}))
      const saved=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries})).map(e=>e.value as Attempt)
      assert.deepEqual(saved,[past,later])
      const [first,other]=saved
      assert.ok(grade(first.item,first.answer).correct&&grade(other.item,other.answer).correct)
      assert.equal(withPrior(repeated,[first]).prior,'question')
      assert.equal(withPrior(other,[first]).prior,undefined)
      const evidence=record([first,repeated,other])[skill]
      assert.deepEqual(evidence.eligible.map(a=>a.id),[first.id,other.id])
      assert.equal(evidence.independent,undefined)
    }
  }
})
