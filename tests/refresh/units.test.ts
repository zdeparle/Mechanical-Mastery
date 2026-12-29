import assert from 'node:assert/strict'
import {test} from 'node:test'
import {convertQuantity,unitChoices} from '../../src/bank/units'
import {loadMath,mathTitles} from '../../src/refresh/catalog'
import {checkMath} from '../../src/refresh/check'

const records=async()=>Promise.all(Object.keys(mathTitles).map(loadMath))
const unicode=(v:number)=>String(v).replace('-', '−')

test('Numerical answers and estimates accept each compatible display unit',async t=>{
  let readings=0
  for (const m of await records()){
    for (const unit of unitChoices(m.unit)){
      const value=convertQuantity(m.answer,m.unit,unit)
      const reading=unicode(value)+' '+unit
      assert.equal(checkMath(m,'answer',reading).kind,'fits',m.id+' '+reading)
      assert.equal(checkMath(m,'estimate',reading).kind,'scale',m.id+' '+reading)
      readings++
    }
    assert.equal(checkMath(m,'answer',String(m.answer)).kind,'fits')
    assert.equal(checkMath(m,'answer',m.answer.toExponential()).kind,'fits')
    assert.equal(checkMath(m,'answer',-m.answer+' '+m.unit).message.includes(m.verify),false)
    const outside=m.tolerance ? 1.1*m.tolerance : 1e-5
    for(const side of [-1,1]){
      assert.notEqual(checkMath(m,'answer',String(m.answer+side*outside)).kind,'fits',m.id)
      assert.equal(checkMath(m,'answer',String(m.answer+side*m.tolerance)).kind,'fits',m.id)
    }
  }
  t.diagnostic(readings+' unit readings checked through both paths')
})

test('Rough ranges are inclusive, separate from solution tolerances and independent of answer clues',async()=>{
  for (const m of await records()){
    const [a,b]=m.range
    for(const x of [a,b]){
      const result=checkMath(m,'estimate',String(x))
      assert.equal(result.kind,'scale')
      assert.ok(result.message.includes(m.scale))
      assert.ok(!result.message.includes(m.solution))
      assert.notEqual(checkMath(m,'answer',String(x)).kind,'fits')
    }
    for(const x of [a-(b-a)/4,b+(b-a)/4]){
      assert.equal(checkMath(m,'estimate',String(x)).kind,'outside',m.id)
    }
  }
})

test('Invalid syntax is distinct from a unit mismatch or an impossible amount',async()=>{
  for(const m of await records()){
    for(const field of ['answer','estimate'] as const){
      for(const text of ['', ' ', '1,000', '1e999', 'NaN', 'Infinity', '1'.repeat(101), 'Math.PI', '<script>']){
        assert.equal(checkMath(m,field,text).kind,'format',m.id+' '+text)
      }
      assert.equal(checkMath(m,field,'7 mol').kind,'unit')
      assert.equal(checkMath(m,field,'5 quarks').kind,'unit')
    }
    if(m.domain==='positive' || m.domain==='count'){
      assert.equal(checkMath(m,'answer','0').kind,'domain',m.id)
      assert.equal(checkMath(m,'estimate','-1').kind,'domain',m.id)
    }
  }
  const root=await loadMath('01-04')
  assert.equal(checkMath(root,'answer','−6000 ms').kind,'domain')
  assert.match(checkMath(root,'answer','−6000 ms').message,/negative root/)
  const slack=await loadMath('05-03')
  assert.equal(checkMath(slack,'answer','-0.1 mm').kind,'domain')
  assert.equal(checkMath(slack,'answer','0').kind,'retry')
  const angle=await loadMath('07-04')
  assert.equal(checkMath(angle,'answer','1 rev').kind,'domain')
  assert.equal(checkMath(angle,'answer','0.625 rev').kind,'fits')
  const count=await loadMath('12-03')
  assert.equal(checkMath(count,'estimate','6.2 paths').kind,'scale')
  assert.equal(checkMath(count,'answer','6.2 paths').kind,'domain')
  assert.equal(checkMath(count,'answer','7 paths').kind,'fits')
})

test('The physical unit is resolved before looking for a familiar numerical detour',async()=>{
  const angle=await loadMath('04-03')
  assert.equal(checkMath(angle,'answer','0.588 rad').kind,'fits')
  assert.equal(checkMath(angle,'answer','0.588').kind,'likely')
  const flow=await loadMath('10-02')
  assert.equal(checkMath(flow,'answer','0.075 L/s').kind,'fits')
  assert.equal(checkMath(flow,'answer','0.075').kind,'likely')
  const percent=await loadMath('03-03')
  assert.equal(checkMath(percent,'answer','0.36 ratio').kind,'fits')
  assert.equal(checkMath(percent,'answer','0.36').kind,'likely')
  const temperature=await loadMath('09-01')
  assert.equal(checkMath(temperature,'answer','120.1%').kind,'fits')
  const force=await loadMath('03-01')
  assert.match(checkMath(force,'answer','−60 kg').message,/mass/)
})

test('Small tolerance shifts do not inherit the feedback for a nearby nominal size',async()=>{
  const m=await loadMath('12-01')
  assert.equal(checkMath(m,'answer','32').message,m.mistakes[0][1])
  assert.equal(checkMath(m,'answer','31.92').message,m.mistakes[2][1])
  assert.equal(checkMath(m,'answer','31.965').kind,'retry')
  assert.equal(checkMath(m,'answer','31960 μm').kind,'fits')
})
