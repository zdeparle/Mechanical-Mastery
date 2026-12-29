import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadMath} from '../../src/refresh/catalog'
import {checkMath} from '../../src/refresh/check'

test('The tilt of the pull and pitch of the roof use different reference lines',async()=>{
  const pull=await loadMath('04-01')
  const roof=await loadMath('04-03')
  // In a planar cross product the 32 cm horizontal handle multiplies the vertical component.
  const horizontal=0.5
  const vertical=Math.sqrt(1-horizontal**2)
  assert.equal(checkMath(pull,'answer',String(32*vertical)).kind,'fits')
  assert.match(pull.prompt,/vertical/)
  const fromVertical=Math.acos(2/Math.hypot(2,3))*180/Math.PI
  const complement=checkMath(roof,'answer',String(fromVertical))
  assert.equal(complement.kind,'likely')
  assert.match(complement.message,/tangent.*vertical/)
  assert.equal(checkMath(roof,'answer',String(90-fromVertical)).kind,'fits')
})

test('Signed displacement and travel differ after reversing a strap, including just at closure',async()=>{
  const strap=await loadMath('05-03')
  // Work in integer micrometers so that the zero-force boundary is exact.
  const path=550+160, position=550-160
  const stretch=(retreat:number)=>Math.max(0,position-retreat-240)
  assert.match(strap.solution,/0\.71 mm/)
  assert.equal(checkMath(strap,'answer',String((path-240)/1000)).kind,'retry')
  assert.match(checkMath(strap,'answer',String(position/1000)).message,/displacement/)
  assert.equal(checkMath(strap,'answer',String(stretch(0)/1000)).kind,'fits')
  assert.deepEqual([149,150,151].map(stretch),[1,0,0])
  assert.match(strap.verify,/zero tension/)
})

test('One positive crest per cycle distinguishes period from half-period and secondary peaks',async()=>{
  const frequency=await loadMath('07-03')
  assert.match(frequency.prompt,/one per cycle/)
  const peaks=[14,26.5,39,51.5,64,76.5,89]
  const intervals=peaks.slice(1).map((t,i)=>t-peaks[i])
  const hz=1000/(intervals.reduce((a,b)=>a+b,0)/intervals.length)
  assert.equal(checkMath(frequency,'answer',String(hz)).kind,'fits')
  assert.notEqual(checkMath(frequency,'answer',String(2*hz)).kind,'fits')
})

test('The delayed signal lags by 225° and leads by 135° at every sampled phase',async()=>{
  const lag=await loadMath('07-04')
  const radians=Math.PI/180
  const waveform=(t:number)=>Math.sin(2*Math.PI*t/8)
  for(const t of [0,0.25,2.1,5,9.7]){
    const phase=2*Math.PI*t/8
    const delayed=waveform(t-21)
    assert.ok(Math.abs(delayed-Math.sin(phase-lag.answer*radians))<1e-12)
    assert.ok(Math.abs(delayed-Math.sin(phase+135*radians))<1e-12)
  }
  assert.equal(checkMath(lag,'answer','-135').kind,'domain')
  assert.match(checkMath(lag,'answer','135').message,/lead/)
  assert.equal(checkMath(lag,'answer','225').kind,'fits')
})

test('Both brackets contain a zero, and the bisection trial need not be the root',async()=>{
  const flow=await loadMath('10-04')
  const readings=[[8,1.4],[10,-0.2],[12,-1.6]]
  const ends=readings.flatMap(([q,r])=>readings.filter(([x,s])=>x>q && r*s<0).map(([x])=>[q,x]))
  assert.deepEqual(ends,[[8,10],[8,12]])
  assert.doesNotMatch(flow.scale,/only the first two/i)
  const trial=flow.answer
  assert.equal(trial-8,10-trial)
  // Piecewise-linear interpolation of each extended record gives a possible continuous,
  // strictly decreasing residual. The unknown sign at the trial can go either way.
  for(const residual of [-0.1,0,0.1]){
    const series=[readings[0],[trial,residual],...readings.slice(1)]
    assert.ok(series.slice(1).every(([q,r],i)=>q>series[i][0] && r<series[i][1]))
  }
  assert.equal(checkMath(flow,'answer','9.75').kind,'likely')
})

test('Unequal signed deviations are compared by magnitude, preserving both limits',async()=>{
  const size=await loadMath('12-01')
  const [low,high]=[32000-120,32000+40]
  const center=size.answer*1000
  assert.equal(center-low,high-center)
  assert.ok(center<32000)
  assert.match(size.scale,/magnitude/)
})

test('Equal weighting of squared strain errors differs from equal weighting of two slopes',async()=>{
  const fit=await loadMath('12-04')
  const cost=(m:number)=>(200-10*m)**2+(720-30*m)**2
  assert.equal(cost(fit.answer),1440)
  for(const m of [20,22,24,26,fit.answer-0.001,fit.answer+0.001]) assert.ok(cost(m)>cost(fit.answer))
  assert.match(fit.prompt,/squared strain errors/)
  assert.match(checkMath(fit,'answer','22').message,/squar/)
})
