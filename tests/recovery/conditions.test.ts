import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupId,type Item} from '../../src/bank'
import {assemble,canPreferRecheck} from '../../src/core/sheets'
import {withPrior,type Attempt} from '../../src/core/study'
import {parseArchive} from '../../src/core/records'
import {casebook,direct,recheckPlan,recheckSlots,relation} from '../../src/recovery'
import {decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {conditions} from '../bank/conditions'
import {answer,at,record} from './examples'

const distinct=(items:Item[])=>[...new Map(items.map(q=>[scenarioId(q),q])).values()]
test('all new conditions are reachable, retain the old decision and offer a further direct check',async t=>{
  const tested=new Set<string>(),scenarios=new Set<string>()
  let comparisons=0,issued=0,tagged=0
  for await(const {older,added} of conditions()){
    for(const q of distinct(added)){
      scenarios.add(scenarioId(q))
      for(const [index,error] of q.errors.entries()){
        const signature=[setupId(q),q.kind,index,error.pattern].join('/')
        tested.add(signature)
        const wrong=answer(q,0,{error:index})
        assert.equal(wrong.grade.pattern,error.pattern,signature)
        assert.equal(wrong.grade.feedback,error.clue,signature)
        const plan=await recheckPlan(casebook(record([wrong])),[wrong])
        assert.ok(plan,signature)
        const target=(await assemble(plan.plan,[wrong],'condition',at(2))).questions[0].item
        assert.ok(recheckSlots.some(slot=>slot===target.slot))
        assert.ok(direct(relation(wrong,target)),signature)
        assert.notEqual(scenarioId(target),scenarioId(q))
        assert.ok(canPreferRecheck(target,[wrong]))
        issued++
        for(const old of distinct(older)){
          const before=answer(old,0,{error:index})
          assert.equal(relation(before,q),'task',signature)
          assert.equal(relation(wrong,old),'task',signature)
          if(error.pattern){
            assert.equal(matchingRule(before,q),error,signature)
            assert.equal(matchingRule(wrong,old),old.errors[index],signature)
            assert.deepEqual(decisionFor(old,old.errors[index]),decisionFor(q,error))
            assert.ok(sameError(before,wrong),signature)
            for(const [i] of q.errors.entries())if(i!==index)assert.ok(!sameError(before,answer(q,1,{error:i})),signature)
            tagged++
          }
          comparisons++
        }
      }
    }
  }
  assert.equal(tested.size,328)
  assert.equal(scenarios.size,136)
  t.diagnostic(issued+' new misses checked, '+comparisons+' two-way comparisons, '+tagged+' tagged response pairs')
})

test('revisiting a setup keeps prior records readable and cannot establish a second independent family',async()=>{
  for await(const {older,added} of conditions()){
    const q=added[0],initial={...older[0],seed:q.seed,form:q.form}
    delete initial.setup
    assert.equal(setupId(initial),setupId(q))
    assert.notEqual(scenarioId(initial),scenarioId(q))
    const first=answer(initial,0,{error:0})
    const next=withPrior(answer(q,1,{activity:'repair'}),[first])
    assert.equal(next.prior,'setup')
    for(const schema of [1,2]){
      const attempts=[first,next],entries=attempts.map(a=>({key:'answer:'+a.id,value:a,at:a.at,rev:a.id}))
      const recovered=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries})).map(e=>e.value as Attempt)
      assert.deepEqual(recovered,attempts)
      for(const a of recovered)assert.deepEqual(JSON.parse(JSON.stringify(grade(a.item,a.answer))),a.grade)
      const history=record(recovered),source=casebook(history)[0]
      assert.equal(source.success?.id,next.id)
      assert.equal(history[q.skill].independent,undefined)
    }
    for(const options of [{hints:1},{reveal:true},{confidence:'guess' as const},{tries:2},{prior:'question' as const}]){
      const trained=answer(q,1,options)
      assert.equal(casebook(record([first,trained])).find(e=>e.a.id===first.id)?.status,'open',q.id)
    }
    const exposed=answer(q,2,{reveal:true})
    assert.ok(!canPreferRecheck(q,[first,exposed]))
    assert.ok(!canPreferRecheck(q,[first,answer(initial,2,{hints:1})]))
    const rollback=withPrior(answer(q,1),[first,exposed])
    assert.equal(rollback.prior,'question')
    assert.equal(casebook(record([first,rollback,exposed]))[0].status,'open')
  }
})

test('a matching task with fewer observations and a different physical decision cannot clear these misses',async()=>{
  const source=await getItem('03-01','mixed'),next=await getItem('03-01','mixed',10)
  assert.ok(source.kind==='match'&&next.kind==='match')
  assert.equal(relation(answer(source,0,{error:0}),next),'task')
  const reduced={...next,left:next.left.slice(1)}
  assert.equal(relation(answer(source,0,{error:0}),reduced),'related')
  const plastic=answer(await getItem('05-02','diagnostic'),0,{error:0})
  const slope=await getItem('05-02','concept')
  assert.ok(!direct(relation(plastic,slope)))
  assert.equal(casebook(record([plastic,answer(slope,1)]))[0].status,'open')
  const unloaded=await getItem('05-02','mixed',5)
  assert.equal(relation(plastic,unloaded),'step')
  assert.equal(casebook(record([plastic,answer(unloaded,1)]))[0].status,'checked')
})
