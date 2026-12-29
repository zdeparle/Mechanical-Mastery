import assert from 'node:assert/strict'
import {test} from 'node:test'
import {evaluate} from '../../src/degree/mark'
import {recallSets} from '../../src/degree/returns'

test('the mass trial and seasonal heat example give usable decimals at their original tolerances',async()=>{
  for(const [course,week,reported,tooCoarse] of [
    ['vibrations','03','2.667 kg','2.67 kg'],
    ['energy','10','1.667','1.67'],
  ]){
    const set=recallSets.find(s=>s.course===course)!
    const task=(await set.read()).find(w=>w.week===week)!.checks[0]
    assert(task.solution.some(line=>line.text.includes(reported)))
    assert.equal(evaluate(task,reported).state,'correct')
    assert.equal(evaluate(task,tooCoarse).state,'miss')
  }
})
