import test from 'node:test'
import {strict as assert} from 'node:assert'
import {skills} from '../../src/course/catalog'
import {guideFor} from '../../src/course/book'
import {checkStep,stepChecks} from '../../src/course/stepFeedback'

test('each guided calculation accepts the keyed value including the stated tolerance, and separates format errors',async()=>{
  for(const {id} of skills){
    const g=(await guideFor(id))!
    const f=g.finish
    for(const value of [f.answer,f.answer-f.tolerance,f.answer+f.tolerance]){
      assert.equal(checkStep(g,value+' '+f.unit).status,'correct',id+' '+value)
    }
    for(const raw of ['','1e900','1,234','1 fortnight','3e+2 x','1/0'])assert.equal(checkStep(g,raw).status,'invalid',id+' '+raw)
    assert.notEqual(checkStep(g,String(f.answer+1.01*f.tolerance)).status,'correct',id)
    assert.equal(checkStep(g,'987654321').status,'retry',id)
  }
})
test('authored comparisons are finite and do not overlap accepted answers or other explanations',async()=>{
  let count=0
  for(const {id} of skills){
    const g=(await guideFor(id))!
    const checks=stepChecks(id)
    assert(checks.length,id+' needs a useful intermediate check')
    const values=[g.finish.answer,...checks.map(row=>row[0])]
    for(const [candidate,feedback] of checks){
      count++
      assert(Number.isFinite(candidate))
      assert.equal(values.filter(v=>Math.abs(v-candidate)<=2*g.finish.tolerance).length,1,id+' '+candidate)
      assert.deepEqual(checkStep(g,candidate.toString()),{status:'check',message:feedback},id)
      assert(feedback.length>32)
    }
  }
  assert(count>=90)
})
test('feedback compares quantities after conversion, accepts signed inputs and handles percentages',async()=>{
  const camera=(await guideFor('06-03'))!
  assert.match(checkStep(camera,'2 mm').message,/orientation/)
  assert.equal(checkStep(camera,'125 μm').status,'correct')
  assert.equal(checkStep(camera,'−0.125 mm').status,'sign')
  assert.equal(checkStep(camera,'125 N').status,'invalid')
  const velocity=(await guideFor('02-01'))!
  assert.equal(checkStep(velocity,'−30 cm/s').status,'correct')
  assert.match(checkStep(velocity,'300 mm/s').message,/smaller mark/)
  const goodman=(await guideFor('08-04'))!
  assert.equal(checkStep(goodman,'50%').status,'correct')
  assert.match(checkStep(goodman,'24%').message,/alternating/)
})
