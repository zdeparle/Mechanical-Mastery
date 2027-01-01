import assert from 'node:assert/strict'
import test from 'node:test'
import {getItem,type Item} from '../../src/bank'
import {casebook,relation} from '../../src/recovery'
import {decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {answer,record} from './examples'
import originals from '../bank/practice-first.json' with {type:'json'}

// A tagged error can be shared across two editions only if both tasks
// actually give the student a chance to make that same decision.
const cases:Record<string,[RegExp,RegExp]>={
  '09-01-exit':[/motor sits outside/i,/losses at a motor/i],
  '11-02-mixed':[/whole load at B/i,/first cooling panel/i],
  '12-03-mixed':[/sealing face must remain continuous/i,/required sealing face/i],
  '03-02-exit':[/magnitude of the net force/i,/magnitude of the resultant/i],
  '07-04-apply':[/down to \d+%/i,/equal reductions/i],
}

test('a related exam cannot repair a mistake on a step that was never tested there',async()=>{
  const verified=new Set<string>()
  for(const data of originals){
    const before=data.q as Item
    const key=cases[before.id]
    if(!key)continue
    const [clue,step]=key
    const load=(form:'A'|'B')=>getItem(before.skill,before.slot,before.seed,form)
    const problem=await load(before.form)
    const error=problem.errors.find(e=>clue.test(e.clue))
    assert(error,problem.id)
    assert.match(decisionFor(problem,error).step,step)
    const miss=answer(problem,0,{answer:error.answer})
    assert.equal(matchingRule(miss,before),undefined,problem.id)
    const against=await load(before.form==='A'?'B':'A')
    const other=matchingRule(miss,against)
    assert(other&&clue.test(other.clue))
    assert.equal(relation(miss,against),'task')
    assert(sameError(miss,answer(against,1,{answer:other.answer})))
    const changed=casebook(record([miss,answer(against,1)]))
    assert.equal(changed.find(row=>row.a.id===miss.id)?.status,'checked')
    for(const seed of [0,1,2,3,4]){
      const exam=await getItem(problem.skill,'exam',seed,problem.form)
      assert.equal(matchingRule(miss,exam),undefined,problem.id)
      assert.equal(relation(miss,exam),'skill')
      for(const mistake of exam.errors){
        const error=answer(exam,1,{answer:mistake.answer})
        assert(!sameError(miss,error))
        assert(!sameError(error,miss))
        const earlier=casebook(record([miss,error])).find(row=>row.a.id===miss.id)
        assert(earlier&&!earlier.repeated)
      }
      const entries=casebook(record([miss,answer(exam,1)]))
      assert.equal(entries.find(row=>row.a.id===miss.id)?.status,'open')
    }
    verified.add(problem.id+':'+problem.form)
  }
  assert.equal(verified.size,10)
})
