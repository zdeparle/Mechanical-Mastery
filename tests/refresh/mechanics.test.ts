import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadMath} from '../../src/refresh/catalog'
import {checkMath} from '../../src/refresh/check'

test('The stated multiplier of time squared already includes half the acceleration',async()=>{
  const move=await loadMath('01-04')
  // A constant acceleration of 5 cm/s² produces a triangular velocity history.
  const t=move.answer
  assert.equal(0.5*t*(5*t),90)
  assert.match(checkMath(move,'answer',String(Math.sqrt(2*90/2.5))).message,/half the stated coefficient/)
  assert.equal(checkMath(move,'answer','-6 s').kind,'domain')
})

test('The same position samples can support different paths if linear interpolation is dropped',async()=>{
  const m=await loadMath('02-01')
  const straight=(t:number)=>46-30*(t-20)/80
  const curved=(t:number)=>46-30*((t-20)/80)**2
  for(const t of [20,100]) assert.equal(straight(t),curved(t))
  assert.equal(checkMath(m,'answer',String(straight(50))).kind,'fits')
  assert.notEqual(checkMath(m,'answer',String(curved(50))).kind,'fits')
  assert.match(m.connection,/many possible paths/)
})

test('Matching velocities at both samples do not establish a derivative at the mark',async()=>{
  const m=await loadMath('02-02')
  const half=0.04
  const velocity=(time:number)=>0.72-6*Math.max(0,time)
  const aLeft=(velocity(0)-velocity(-half))/half
  const aRight=(velocity(half)-velocity(0))/half
  assert.equal(aLeft,0)
  assert.equal(aRight,-6)
  assert.equal(m.answer,(aLeft+aRight)/2)
  assert.match(m.verify,/no single instantaneous acceleration/)
  assert.equal(checkMath(m,'answer','+3 m/s²').kind,'likely')
})

test('The pause can pass the rough estimate and still leave too little travel time',async()=>{
  const m=await loadMath('02-04')
  const allowed=(p:number)=>p>=3 && p<=8 && 18-p>=11.5
  assert.ok(allowed(m.answer))
  assert.equal(allowed(m.answer+1e-5),false)
  assert.equal(allowed(7),false)
  const estimate=checkMath(m,'estimate','7 s')
  assert.equal(estimate.kind,'scale')
  assert.match(estimate.message,/travel minimum/)
  assert.notEqual(checkMath(m,'answer','7 s').kind,'fits')
  assert.equal(checkMath(m,'answer','11.5 s').kind,'likely')
})

test('A cable force cannot exceed its total magnitude along one axis, and sensor counts need calibration',async()=>{
  const cable=await loadMath('03-01')
  assert.equal(Math.hypot(cable.answer,25),65)
  assert.equal(checkMath(cable,'answer','−156 N').kind,'likely')
  const cell=await loadMath('03-02')
  const gain=6, zero=-7
  assert.equal(gain*cell.answer+zero,-61)
  assert.match(checkMath(cell,'answer','-54').message,/counts/)
})

test('The average of force magnitudes and the magnitude of the average differ across a reversal',async()=>{
  const m=await loadMath('03-04')
  const eachMillisecond=[-40,-40,-40,...Array<number>(9).fill(8)]
  const mean=(v:number[])=>v.reduce((a,b)=>a+b,0)/v.length
  assert.equal(mean(eachMillisecond),m.answer)
  assert.equal(mean(eachMillisecond.map(Math.abs)),16)
  assert.equal(checkMath(m,'answer','16 N').kind,'likely')
  assert.equal(checkMath(m,'answer','−48 N·ms').kind,'unit')
  assert.ok(Math.max(...eachMillisecond.map(Math.abs))>Math.abs(m.answer))
  assert.match(m.connection,/impulse/)
})

test('Fourth powers and effective lengths retain their distinct scaling laws',async()=>{
  const area=await loadMath('06-03')
  assert.equal(checkMath(area,'answer','4650').kind,'likely')
  assert.equal(checkMath(area,'answer','4.65e-8 m^4').kind,'fits')
  const column=await loadMath('06-04')
  const critical=(L:number,K:number)=>Math.PI**2*1500/(K*L)**2
  const baseline=critical(2.4,1)
  assert.ok(Math.abs(critical(column.answer,1)/baseline-0.64)<1e-12)
  assert.equal(critical(4.8,0.5),baseline)
  assert.match(column.connection,/buckles elastically/)
})
