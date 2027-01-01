import assert from 'node:assert/strict'
import test from 'node:test'
import {getItem,grade,scenarioId,setupId,type Item,type Slot} from '../../src/bank'
import {checkIndex} from '../../src/bank/checks'
import {parseArchive} from '../../src/core/records'
import {assemble,canPreferRecheck,familiarAnswer} from '../../src/core/sheets'
import {withPrior,type Attempt} from '../../src/core/study'
import {casebook,direct,recheckPlan,relation} from '../../src/recovery'
import {decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {connection} from '../../src/recovery/connections'
import {answer,at,record} from './examples'

const forms=['A','B'] as const
const checks=Object.entries(checkIndex).map(([id,[setup,source,title]])=>({
  id,slot:id.slice(6) as Slot,skill:id.slice(0,5),source,setup,title
}))
async function pool(skill:string,slot:Slot){
  const rows:Item[]=[]
  for(const form of forms)for(let seed=0;seed<20;seed++)rows.push(await getItem(skill,slot,seed,form))
  return rows
}
async function issue(a:Attempt){
  const request=await recheckPlan(casebook(record([a])),[a])
  assert.ok(request)
  const question=(await assemble(request.plan,[a],'repair',at(1))).questions[0].item
  const pick=request.picks[0]
  assert.ok(direct(pick.relation),a.item.id+' '+a.grade.pattern)
  assert.equal(pick.relation,relation(a,question))
  assert.equal(request.plan.kind,'repair')
  assert.equal(request.plan.timed,false)
  assert.equal(pick.exposure,undefined)
  assert.ok(!['diagnostic','test1','test2','exam'].includes(question.slot))
  assert.ok(canPreferRecheck(question,[a]))
  assert.ok(!familiarAnswer(question,[a]))
  assert.notEqual(scenarioId(a.item),scenarioId(question))
  assert.equal(casebook(record([a,answer(question,1,{activity:'repair'})]))[0].status,'checked')
  return {question,pick}
}

test('the same reviewed error must be reachable on every new counterpart, including both angle and tolerance branches',async t=>{
  let pairs=0,deliveries=0,preferred=0
  const opening=new Set<string>()
  for(const {skill,source,slot,setup,id,title} of checks){
    const targets=(await pool(skill,slot)).filter(q=>q.setup===setup)
    assert.equal(targets.length,setup==='workshop'?8:16)
    for(const original of await pool(skill,source)){
      for(const [i,error] of original.errors.entries()){
        const a=answer(original,0,{error:i})
        assert.equal(a.grade.pattern,error.pattern)
        const {question,pick}=await issue(a)
        if(question.id===id&&question.setup===setup){
          assert.equal(pick.label,title)
          assert.ok(pick.why.includes(connection(original,question)!))
          preferred++
        }
        if(original.seed===0&&i===0){
          opening.add(original.id+'-'+original.form)
          assert.equal(question.id,id)
          assert.equal(question.setup,setup)
        }
        for(const candidate of targets){
          const rule=matchingRule(a,candidate)
          assert.ok(rule,id+' '+error.pattern)
          const wrong=answer(candidate,1,{answer:rule.answer})
          assert.equal(relation(a,candidate),'step')
          assert.ok(sameError(a,wrong))
          assert.equal(wrong.grade.feedback,rule.clue)
          assert.deepEqual(decisionFor(original,error),decisionFor(candidate,rule))
          for(const other of candidate.errors)if(other!==rule){
            assert.ok(!sameError(a,answer(candidate,1,{answer:other.answer})),candidate.id)
          }
          pairs++
        }
        deliveries++
      }
    }
  }
  assert.equal(opening.size,70)
  assert.equal(deliveries,3320)
  assert.equal(pairs,52160)
  t.diagnostic(deliveries+' issued, '+preferred+' reached new practice, '+pairs+' specific response pairs')
})

test('every new practice error has a different gradeable counterpart without earning a second family',async t=>{
  let issued=0
  const positions=new Set<string>()
  for(const {slot,skill,setup} of checks){
    const items=(await pool(skill,slot)).filter(q=>q.setup===setup)
    for(const original of items)for(const [i,error] of original.errors.entries()){
      positions.add([setupId(original),original.kind,error.pattern,i].join('/'))
      const a=answer(original,0,{error:i})
      const {question,pick}=await issue(a)
      assert.equal(pick.novelty,'variant')
      assert.equal(setupId(question),setupId(original))
      const one=answer(original,0),two=answer(question,1)
      assert.equal(record([one,two])[skill].independent,undefined)
      if(original.kind!=='fbd')assert.ok(!grade(question,original.key).correct)
      issued++
    }
  }
  assert.equal(positions.size,88)
  assert.equal(issued,1384)
  t.diagnostic(positions.size+' new positions, '+issued+' follow-up problems issued')
})

test('data changes never override an opened hint, exposed solution or compromised response for the same setup',async()=>{
  for(const {slot,skill,source,setup} of checks){
    const old=await getItem(skill,source)
    const candidate=await getItem(skill,slot,setup==='workshop'?3:2)
    const other=await getItem(skill,slot,setup==='workshop'?3:2,'B')
    const miss=answer(old,0,{error:0})
    for(const prior of [{hints:1},{reveal:true}]){
      const leaked=answer(candidate,1,prior)
      assert.ok(!canPreferRecheck(other,[miss,leaked]))
    }
    for(const condition of [{hints:1},{confidence:'guess' as const},{tries:2},{prior:'question' as const}]){
      const trained=answer(candidate,2,condition)
      assert.equal(casebook(record([miss,trained]))[0].status,'open')
    }
  }
})

test('the third setup is independent of earlier seed snapshots, while the original and alternate remain recoverable',async()=>{
  for(const {id,skill,slot,setup} of checks.filter(c=>c.setup==='workshop')){
    const primary=await getItem(skill,slot,0)
    const alternate=await getItem(skill,slot,2)
    const current=await getItem(skill,slot,3)
    assert.equal(current.setup,setup)
    assert.equal(current.id,id)
    const legacy:Partial<Item>={...primary,seed:3}
    delete legacy.setup
    const rows=[answer(legacy as Item,0),answer(alternate,1),answer(current,2)]
    assert.equal(new Set(rows.map(r=>setupId(r.item))).size,3)
    assert.equal(withPrior(rows[2],rows.slice(0,2)).prior,undefined)
    for(const schema of [1,2]){
      const entries=rows.map(a=>({key:'answer:'+a.id,rev:a.id,at:a.at,value:a}))
      const restored=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries})).map(e=>e.value as Attempt)
      assert.deepEqual(restored,rows)
      for(const a of restored)assert.ok(grade(a.item,a.answer).correct)
      assert.equal(record(restored)[skill].independent,undefined)
    }
  }
})

test('shared labels cannot clear a question that asks for a different physical operation',async()=>{
  for(const [skill,source,tag,neighbor] of [
    ['01-03','test2','sign','exit'],
    ['03-02','test1','dimension','apply'],
    ['05-03','test1','inversion','debug'],
    ['07-04','exam','frequency-decay','apply'],
    ['12-03','test1','multiplicity','apply'],
  ] as const){
    const original=await getItem(skill,source)
    const different=await getItem(skill,neighbor)
    const a=answer(original,0,{error:tag}),b=answer(different,1,{error:tag})
    assert.ok(!sameError(a,b),skill)
    assert.ok(!direct(relation(a,different)),skill)
    assert.equal(casebook(record([a,answer(different,1)]))[0].status,'open')
  }
})

test('a damaged duplicate response rule does not guess whether the learner supplied the residual or its uncertainty',async()=>{
  const original=await getItem('12-04','test1')
  const other=await getItem('12-04','exit',2)
  const miss=answer(original,0,{error:1})
  assert.equal(relation(miss,other),'step')
  other.errors[2].answer=other.errors[1].answer
  assert.equal(matchingRule(miss,other),undefined)
  assert.ok(!direct(relation(miss,other)))
})
