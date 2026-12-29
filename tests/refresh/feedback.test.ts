import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {convertQuantity,unitChoices} from '../../src/bank/units'
import {MathCard} from '../../src/refresh/Card'
import {loadMath,mathTitles} from '../../src/refresh/catalog'
import {blankMath} from '../../src/refresh/schema'
import {checkMath} from '../../src/refresh/check'

async function text(id:string) {
  return renderToStaticMarkup(createElement(MathCard, {
    exercise:await loadMath(id), draft:blankMath, save:()=>assert.fail('display must not write'),
  })).replace(/<[^>]*>/g,' ')
}

test('A volume ratio and its logarithm are both dimensionless and have different signs in compression',async()=>{
  const log=await loadMath('09-02')
  const labels=await text(log.id)
  assert.match(labels,/Answer \(dimensionless\)/)
  assert.match(labels,/Estimate \(dimensionless, optional\)/)
  assert.doesNotMatch(labels,/Answer as a ratio/)
  const ratio=450/1800
  assert.equal(checkMath(log,'answer',String(ratio)).kind,'likely')
  assert.equal(checkMath(log,'answer',String(-2*Math.LN2)).kind,'fits')
  assert.equal(checkMath(log,'answer','-1.386 L').kind,'unit')
  assert.match(checkMath(log,'answer','-1.386 kPa').message,/dimensionless/)
  const temperature=await loadMath('09-01')
  assert.equal(checkMath(temperature,'answer','120.12%').kind,'fits')
})

test('Percentage points set an absolute window even for negative microstrain',async()=>{
  const m=await loadMath('05-02')
  const label=await text(m.id)
  assert.match(label,/±0\.0001 percentage points/)
  for(const sign of [-1,1]){
    // One microstrain is 0.0001 percentage points, approximately 0.074% of this reading.
    assert.equal(checkMath(m,'answer',(-1350+sign)+' microstrain').kind,'fits')
    assert.equal(checkMath(m,'answer',(-1350+1.01*sign)+' microstrain').kind,'retry')
  }
  assert.equal(checkMath(m,'answer','−0.00135 strain').kind,'fits')
  assert.equal(checkMath(m,'answer','−0.00135').kind,'likely')
})

test('Bare fractions get a unit repair only where one conversion actually fixes the result',async()=>{
  for (const [id,x] of [['04-04',204/240],['08-01',0.92*0.85],['11-03',1-(300/375)**4]] as const){
    const m=await loadMath(id)
    const bare=checkMath(m,'answer',String(x))
    assert.equal(bare.kind,'likely')
    assert.match(bare.message,/fraction.*ratio/)
    assert.equal(checkMath(m,'answer',x+' ratio').kind,'fits')
    assert.equal(checkMath(m,'answer',(x*100)+'%').kind,'fits')
    assert.equal(checkMath(m,'answer',x+'%').kind,'retry')
    assert.equal(checkMath(m,'estimate',String(x)).kind,'outside')
    assert.doesNotMatch(checkMath(m,'answer',String(x+0.001)).message,/append/)
  }
})

test('Each recognized intermediate unit points back to the requested physical quantity',async()=>{
  const readings:[string,string,RegExp][]=[
    ['02-02','-6 m/s',/elapsed time/],
    ['03-04','−48 N·ms',/impulse/i],
    ['04-01','16 N mm',/shortest distance/],
    ['05-01','0.85 cm',/mm\^2/],
    ['06-02','1320 mm^3',/first moment/],
    ['06-03','465 mm²',/four length factors/],
    ['07-01','-3.5 Hz',/angle per turn/],
    ['07-03','0.0125 s',/reciprocal/],
    ['07-03','502.65 rad/s',/2π/],
    ['07-04','5 ms',/angle in degrees/],
    ['09-01','358.15 K',/absolute temperatures/],
    ['09-02','450 mL',/natural logarithm/],
    ['09-04','180 J',/signed energy/],
    ['10-02','4.5 L',/collection time/],
    ['11-01','0.4167 W/°C',/conductance/],
    ['11-01','2.4 J/K',/rate of heat transfer/],
    ['11-02','168 cm',/cm\^2/],
    ['12-04','720 ppm',/strain per kelvin/],
  ]
  for(const [id,input,cue] of readings) {
    const m=await loadMath(id)
    for(const field of ['estimate','answer'] as const){
      const reply=checkMath(m,field,input)
      assert.equal(reply.kind,'unit',input)
      assert.match(reply.message,cue,input)
      assert.equal(checkMath(m,field,'2 unknown').kind,'unit')
      assert.doesNotMatch(checkMath(m,field,'2 unknown').message,cue)
      assert.equal(checkMath(m,field,'1,000').kind,'format')
    }
  }
})

test('Near a common intermediate reading, compare without claiming equality',async()=>{
  const m=await loadMath('12-01')
  assert.equal(checkMath(m,'answer','32').message,m.mistakes[0][1])
  assert.match(checkMath(m,'answer','32009 μm').message,/Compare with 32 mm/)
  assert.equal(checkMath(m,'answer','31.965').kind,'retry')
  assert.equal(checkMath(m,'answer','31.96').kind,'fits')
})

test('Converted estimate and tolerance endpoints stay inclusive in both directions',async t=>{
  let checks=0
  for(const id of Object.keys(mathTitles)){
    const m=await loadMath(id)
    for(const unit of unitChoices(m.unit)){
      const value=(x:number)=>convertQuantity(x,m.unit,unit)+' '+unit
      for(const sign of [1,-1]){
        const edge=m.range[sign===1?1:0]
        assert.equal(checkMath(m,'estimate',value(edge)).kind,'scale',id+' '+unit)
        assert.equal(checkMath(m,'estimate',value(edge+sign*1e-6)).kind,'outside',id+' '+unit)
        const limit=m.answer+sign*m.tolerance
        assert.equal(checkMath(m,'answer',value(limit)).kind,'fits',id+' '+unit)
        assert.notEqual(checkMath(m,'answer',value(limit+sign*1e-6)).kind,'fits',id+' '+unit)
        checks+=4
      }
    }
  }
  t.diagnostic(checks+' boundary and just-outside checks after unit conversion')
})
