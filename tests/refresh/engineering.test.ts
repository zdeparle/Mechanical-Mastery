import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadMath} from '../../src/refresh/catalog'
import {checkMath} from '../../src/refresh/check'

test('Delivered power and nut-factor uncertainty use different operations on percentages',async()=>{
  const gear=await loadMath('08-01')
  const input=500,firstLoss=40,secondLoss=69
  assert.equal((input-firstLoss-secondLoss)/input*100,gear.answer)
  assert.equal(checkMath(gear,'answer','21.8%').kind,'likely')
  const bolt=await loadMath('08-02')
  // At 24 N·m and 10 mm diameter sample the whole range of K, including the endpoints.
  const kN=Array.from({length:101},(_,n)=>24/((200+n)/1000*0.010)/1000)
  assert.equal(Math.min(...kN),bolt.answer)
  assert.equal(Math.max(...kN),12)
  assert.ok(kN[0]-kN[50]>kN[50]-kN[100])
  assert.equal(checkMath(bolt,'answer','5.333 kN').kind,'likely')
})

test('A closed joint balances the bolt tension against compression and separating load',async()=>{
  const joint=await loadMath('08-03')
  const preload=10, tension=12.1, separation=7.5
  const compression=tension-separation
  assert.ok(compression>0)
  assert.equal(compression-preload,joint.answer)
  assert.equal(checkMath(joint,'answer','-2.1').kind,'likely')
  assert.match(joint.example,/compression/)
})

test('Changing dwell alters a time average without changing the fatigue amplitude',async()=>{
  const stress=await loadMath('08-04')
  const midpoint=(-36+92)/2
  const timeAverage=(3*92-36)/4
  assert.notEqual(timeAverage,midpoint)
  assert.equal(92-midpoint,stress.answer)
  assert.equal(midpoint-(-36),stress.answer)
  assert.match(stress.connection,/time average/)
})

test('Quasi-static ideal gas compression gives a negative work integral, independent of volume units',async()=>{
  const log=await loadMath('09-02')
  // Midpoint quadrature of p dV divided by nRT with p/(nRT)=1/V.
  for(const scale of [1,1000,0.001]){
    const start=1.8*scale, end=0.45*scale
    const slices=2000, step=(end-start)/slices
    let integral=0
    for(let i=0;i<slices;i++) integral+=step/(start+(i+0.5)*step)
    assert.ok(Math.abs(integral-log.answer)<1e-6)
  }
  assert.match(log.connection,/reversibly at constant temperature/)
  assert.equal(checkMath(log,'answer','5.521').kind,'likely')
})

test('A closed energy cycle can transfer heat, and two reservoirs can conserve energy while gaining entropy',async()=>{
  const cycle=await loadMath('09-03')
  const heat=[-100,75,0,110], work=[20,30,30,5]
  const changes=heat.map((q,i)=>q-work[i])
  assert.deepEqual(changes,[-120,45,-30,cycle.answer])
  assert.equal(changes.reduce((a,b)=>a+b,0),0)
  assert.ok(heat.reduce((a,b)=>a+b,0)>0)
  assert.equal(checkMath(cycle,'answer','-14.88').kind,'likely')
  const pair=await loadMath('09-04')
  const gain=(hot:number)=>180/300-180/hot
  assert.ok(Math.abs(pair.answer-gain(450))<1e-12)
  assert.ok(gain(301)>0 && gain(301)<gain(450))
  assert.equal(gain(300),0)
  assert.match(pair.verify,/tends to zero/)
})

test('Parallel conductance adds watts per kelvin, and fin efficiency weights only the exposed fin area',async()=>{
  const paths=await loadMath('11-01')
  for(const difference of [0.1,18,120]){
    const rate=difference/3+difference/12
    assert.ok(Math.abs(rate*paths.answer-difference)<1e-12)
  }
  assert.match(paths.connection,/W\/K/)
  const cooler=await loadMath('11-02')
  const h=25, rise=20
  const baseWatts=h*0.0048*rise
  const finWatts=0.75*h*0.016*rise
  const equivalentWatts=h*(cooler.answer/1e4)*rise
  assert.ok(Math.abs(equivalentWatts-(baseWatts+finWatts))<1e-12)
  // A 10 cm² footprint gives effectiveness 12 for efficiency 0.75.
  assert.equal(finWatts/(h*0.001*rise),12)
  assert.match(cooler.title,/efficiency/)
})

test('Fourth-power radiation compares absolute temperatures, exponential cooling uses temperature excess',async()=>{
  const radiation=await loadMath('11-03')
  const emitted=(kelvin:number)=>5.67e-8*kelvin**4
  assert.ok(Math.abs(100*(emitted(375)-emitted(300))/emitted(375)-radiation.answer)<1e-12)
  assert.equal(checkMath(radiation,'answer','36').kind,'likely')
  const cooling=await loadMath('11-04')
  for(const offset of [0,273.15]){
    const room=26+offset,initial=86+offset
    const at=(t:number)=>room+(initial-room)*Math.exp(-t/40)
    assert.ok(Math.abs(at(cooling.answer)-(41+offset))<1e-12)
    assert.ok(at(80)<41+offset)
  }
  assert.match(checkMath(cooling,'answer','24.0824 s').message,/base-ten/)
  assert.match(checkMath(cooling,'answer','80 s').message,/halvings/)
})
