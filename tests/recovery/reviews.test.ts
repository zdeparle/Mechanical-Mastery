import assert from 'node:assert/strict'
import test from 'node:test'
import {earlierDelivery} from '../bank/previous-workshop'
import {getItem,grade,scenarioId,setupId,setupLabel,slots,type Item,type Slot} from '../../src/bank'
import {reviews} from '../../src/bank/checks/reviews'
import {practiceRole,reviewed} from '../../src/recovery/reviewed'
import {skills} from '../../src/course/catalog'
import {assemble,canPreferRecheck,familiarAnswer} from '../../src/core/sheets'
import {parseArchive} from '../../src/core/records'
import {withPrior,type Attempt} from '../../src/core/study'
import {casebook,direct,recheckPlan,recheckSlots,relation} from '../../src/recovery'
import {authoredRule,decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {connection} from '../../src/recovery/connections'
import {answer,at,record} from './examples'

type Rule=Item['errors'][number]
type Role=NonNullable<ReturnType<typeof practiceRole>>
const forms=['A','B'] as const
const setup=(id:string)=>id+':'+reviews[id][0]
const problems=(id:string)=>Promise.all(forms.map(form=>getItem(id.slice(0,5),id.slice(6) as Slot,6,form)))
const roles=async()=>{
  const targets=new Map<Role,[Item,Rule][]>()
  assert.deepEqual(Object.keys(reviewed).sort(),Object.keys(reviews).sort())
  for(const [id,[,,...rules]] of Object.entries(reviewed)){
    const pair=await problems(id)
    for(const q of pair){
      assert.equal(setupId(q),setup(id))
      assert.equal(q.errors.length,rules.length,id)
      for(const [i,rule] of q.errors.entries()){
        const role=practiceRole(q,rule)
        assert.ok(role,id+' '+i)
        if(rules[i][0].startsWith('_'))continue
        const group=targets.get(role)??[]
        group.push([q,rule])
        targets.set(role,group)
      }
    }
  }
  for(const [role,targetsForRole] of targets)assert.equal(targetsForRole.length,2,role.step)
  return targets
}

test('every reviewed error has two distinct, independently graded practice responses on the same decision',async t=>{
  const available=await roles(),hit=new Set<Role>(),openings=new Set<string>()
  let delivered=0,pairs=0
  const positions=new Set<string>()
  for(const {id} of skills)for(const slot of slots){
    if(recheckSlots.some(s=>s===slot))continue
    for(const form of forms)for(let seed=0;seed<20;seed++){
      // Run the complete twenty-seed archive for the original reviews.
      // The replacement decisions have their own targeted checks.
      const family=id+'-'+slot
      const source=family==='01-04-test1'||family==='03-04-test2'
        ? earlierDelivery(family,form,seed)
        : await getItem(id,slot,seed,form)
      for(const [i,rule] of source.errors.entries()){
        const role=practiceRole(source,rule)
        if(!role)continue
        positions.add([setupId(source),source.kind,rule.pattern,i].join('/'))
        const miss=answer(source,0,{error:i})
        assert.deepEqual(authoredRule(miss),rule)
        hit.add(role)
        const targets=available.get(role)
        assert.ok(targets,source.id+' '+role.step)
        for(const [q,target] of targets){
          assert.ok(recheckSlots.some(s=>s===q.slot))
          assert.notEqual(q.id,source.id)
          assert.equal(q.skill,id)
          assert.equal(relation(miss,q),'step',role.step)
          assert.equal(matchingRule(miss,q),target)
          assert.deepEqual(decisionFor(source,rule),decisionFor(q,target))
          const wrong=answer(q,1,{answer:target.answer})
          assert.equal(wrong.grade.pattern,target.pattern)
          assert.equal(wrong.grade.feedback,target.clue)
          assert.ok(sameError(miss,wrong))
          for(const other of q.errors)if(other!==target)assert.ok(!sameError(miss,answer(q,1,{answer:other.answer})))
          pairs++
        }
        if(!seed&&!i)openings.add(source.id+' '+form)
        const selected=await recheckPlan(casebook(record([miss])),[miss])
        assert.ok(selected)
        const next=(await assemble(selected.plan,[miss],'check',at(1))).questions[0].item
        assert.equal(setupId(next),setupId(targets[0][0]),role.step)
        assert.equal(selected.picks[0].label,setupLabel(next))
        assert.equal(selected.picks[0].relation,'step')
        assert.equal(selected.picks[0].exposure,undefined)
        assert.ok(selected.picks[0].why.includes(connection(source,next)!))
        const success=answer(next,1,{activity:'repair'})
        assert.equal(casebook(record([miss,success]))[0].status,'checked')
        delivered++
      }
    }
  }
  assert.deepEqual(hit,new Set(available.keys()))
  t.diagnostic(openings.size+' openings, '+positions.size+' assessment positions, '+delivered+' deliveries, '+pairs+' reviewed pairs')
  assert.equal(openings.size,67)
  assert.equal(positions.size,286)
})

test('the changed answer is available once and cannot count two settings as two families',async t=>{
  let positions=0
  for(const id of Object.keys(reviews)){
    const [a,b]=await problems(id)
    assert.notEqual(scenarioId(a),scenarioId(b))
    assert.equal(setupId(a),setupId(b))
    assert.equal(record([answer(a,0),answer(b,1)])[a.skill].independent,undefined)
    for(const [first,later] of [[a,b],[b,a]]){
      for(const [i,rule] of first.errors.entries()){
        const miss=answer(first,0,{error:i})
        assert.equal(relation(miss,later),'task')
        assert.equal(matchingRule(miss,later),later.errors[i],rule.pattern)
        assert.equal(familiarAnswer(later,[miss]),false,id)
        assert.ok(canPreferRecheck(later,[miss]))
        const selected=await recheckPlan(casebook(record([miss])),[miss])
        assert.ok(selected)
        const next=(await assemble(selected.plan,[miss],'check',at(1))).questions[0].item
        assert.equal(setupId(next),setupId(first))
        assert.equal(scenarioId(next),scenarioId(later))
        assert.ok(direct(selected.picks[0].relation))
        const correct=withPrior(answer(later,1),[miss])
        assert.equal(correct.prior,'setup')
        assert.equal(casebook(record([miss,correct]))[0].status,'checked')
        positions++
      }
      const miss=answer(first,0,{error:0})
      for(const options of [{hints:1},{reveal:true},{confidence:'guess' as const},{tries:2}]){
        const help=answer(later,1,options)
        assert.equal(casebook(record([miss,help]))[0].status,'open')
      }
      assert.ok(!canPreferRecheck(later,[miss,answer(first,1,{hints:1})]))
      const opened=answer(later,3,{reveal:true})
      const early=withPrior(answer(later,1),[opened])
      assert.equal(early.prior,'question')
      assert.equal(casebook(record([miss,opened,early]))[0].status,'open')
    }
  }
  t.diagnostic(positions+' follow-ups on the practice material itself')
})

test('a stored question survives reassignment of its seed without changing the key, setup, flag or grade',async()=>{
  for(const id of Object.keys(reviews)){
    const [q]=await problems(id)
    const original=await getItem(q.skill,q.slot)
    const old={...original,seed:q.seed}
    delete old.setup
    assert.equal(setupId(old),setupId(original))
    assert.notEqual(setupId(old),setupId(q))
    const rows=[answer(old,0,{error:0}),answer(q,1),answer(q,2,{prior:'question'})]
    for(const schema of [1,2]){
      const entries=rows.map(a=>({key:'answer:'+a.id,value:a,at:a.at,rev:a.id}))
      const restored=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries})).map(e=>e.value as Attempt)
      assert.deepEqual(restored,rows)
      for(const a of restored)assert.deepEqual(JSON.parse(JSON.stringify(grade(a.item,a.answer))),a.grade)
    }
  }
})
