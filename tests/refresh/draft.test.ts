import assert from 'node:assert/strict'
import {test} from 'node:test'
import {blankMath,validMath} from '../../src/refresh/schema.js'
import {editMath,checkMath} from '../../src/refresh/check'
import {loadMath} from '../../src/refresh/catalog'

test('Only versioned learner text and disclosure state survive import',()=>{
  assert.ok(validMath(blankMath))
  const full={
    version:1,estimate:'−14 cm',answer:'−0.15 m',estimated:true,checked:true,hint:true,solution:true,
  }
  assert.ok(validMath(JSON.parse(JSON.stringify(full))))
  for(const value of [null,[],{},false,0,'math:01-02',Object.create(full)]) assert.equal(validMath(value),false)
  for(const key of Object.keys(full)){
    const missing:Record<string,unknown>={...full}
    delete missing[key]
    assert.ok(!validMath(missing))
  }
  for(const changes of [
    {answer:null},{estimate:[]},{answer:32},{estimate:'  '},{answer:'\n'}, {answer:'0'.repeat(101)},
    {estimate:'0'.repeat(101)},{checked:1},{hint:'yes'},{estimated:''},{solution:[]},
    {version:0},{version:'1'},{version:2},{correct:true},{mastery:1},{grade:1},{id:'06-03'},
  ]) assert.ok(!validMath({...full,...changes}))
  assert.ok(validMath({...blankMath,answer:'1'.repeat(100),estimate:'2'.repeat(100)}))
  assert.ok(validMath({...blankMath,estimate:'1e-',answer:'−',hint:true}))
})

test('Editing either value clears only its own stale check',async()=>{
  const m=await loadMath('01-02')
  const saved={...blankMath,estimate:'−14 cm',estimated:true,answer:'15',checked:true,hint:true,solution:false}
  const answer=editMath(saved,'answer','−0.15 m')
  assert.ok(validMath(answer))
  assert.deepEqual(answer,{...saved,answer:'−0.15 m',checked:false})
  const checked={...answer,checked:true}
  const estimate=editMath(checked,'estimate','−12')
  assert.ok(validMath(estimate))
  assert.deepEqual(estimate,{...checked,estimate:'−12',estimated:false})
  assert.equal(checkMath(m,'answer',estimate.answer).kind,'fits')
  assert.equal(checkMath(m,'answer',saved.answer).kind,'likely')
  assert.equal(editMath(saved,'answer','2'.repeat(101)).answer.length,100)
  assert.equal(blankMath.answer,'')
  assert.ok(!blankMath.checked)
})
