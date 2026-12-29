import assert from 'node:assert/strict'
import {test} from 'node:test'
import {parseQuantity} from '../../src/bank/units'
import {loadMath} from '../../src/refresh/catalog'
import {checkMath} from '../../src/refresh/check'

test('The rail example teaches keyboard input and the printed trial quantity is ready to enter',async()=>{
  const m=await loadMath('06-03')
  const sample=m.steps.join(' ').match(/\b\d+ mm\^4\b/)?.[0]
  assert.ok(sample)
  const result=parseQuantity(sample,'cm⁴')
  assert.ok('value' in result && Math.abs(result.value-1.8)<1e-12)
  const supplied=m.prompt.match(/\b\d+ mm⁴/)?.[0]
  assert.ok(supplied)
  assert.equal(checkMath(m,'answer',supplied).kind,'fits')
  assert.match(m.verify,/46 500 mm⁴/)
})

test('Digit grouping gets a formatting explanation and never a silent conversion',async()=>{
  const m=await loadMath('06-03')
  for(const gap of [' ','\u00a0','\u202f','\u2009']){
    for(const field of ['answer','estimate'] as const){
      const result=checkMath(m,field,'46'+gap+'500 mm⁴')
      assert.equal(result.kind,'format')
      assert.match(result.message,/spaces between digits/)
    }
  }
  assert.equal(checkMath(m,'answer','46,500 mm⁴').kind,'format')
  assert.equal(checkMath(m,'answer','46500 mm²').kind,'unit')
  assert.equal(checkMath(m,'answer','4.65e4 mm^4').kind,'fits')
  // A space before an inverse unit is legitimate.
  const fit=await loadMath('12-04')
  assert.equal(checkMath(fit,'answer','0.0000236 1/K').kind,'fits')
})
