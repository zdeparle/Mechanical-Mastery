import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig } from '../../src/rigs'
import { cameraPath, moveCheck, reach } from '../../src/rigs/calculus'
import { brakeWork, constantStop, pulse, sledBoundary, stopPulse } from '../../src/rigs/forces'
import { driveShaft, tensileCycle, tensileReadings, tiePair } from '../../src/rigs/materials'

function near(actual:number,expected:number,tolerance=1e-9) {
  assert.ok(Math.abs(actual-expected)<=tolerance*Math.max(1,Math.abs(expected)),actual+' vs '+expected)
}

test('Rates • a coordinate translation cancels in velocity, one-sided acceleration jumps',async()=>{
  const r=await loadRig('02-01')
  const m=r.solve({}).metrics
  near(m[0].value,.5)
  for(const window of [0,1,2,3]){
    near(r.solve({window,origin:4.3}).metrics[0].value,r.solve({window,origin:-4}).metrics[0].value)
  }
  const q=cameraPath(r.defaults)
  near(q.at(1).aLeft,.8)
  near(q.at(1).aRight,0)
  near(q.at(1).velocity,.8)
  near(q.at(1).x,.4)
  const b=await loadRig('02-02')
  near(b.solve({}).metrics[1].value,.72)
  near(b.solve({}).metrics[2].value,.8)
  near(b.solve({interval:1}).metrics[1].value,.7996)
  assert.throws(()=>q.at(4.01),RangeError)
})

test('Path • analytic areas across sign reversals equal an independent speed quadrature',()=>{
  for(const [v1,v2,v3,T] of [[0,0,0,2],[.8,.8,-.4,4],[1,-1,1,3.9],[-.23,.87,-1.2,8]]){
    const q=cameraPath({v1,v2,v3,duration:T})
    const v=[0,v1,v2,v3,0]
    const speed=(t:number)=>{
      const j=Math.min(3,Math.floor(t*4)),z=4*t-j
      return Math.abs((1-z)*v[j]+z*v[j+1])
    }
    let sum=0
    for(let i=0;i<16000;i++)sum+=speed((i+.5)/16000)
    near(q.end.distance,sum*T/16000,2e-7)
    near(q.end.x,T*(v1+v2+v3)/4)
    near(q.end.velocity,0)
    for(let i=1;i<=29;i++){
      const t=T*i/30,dt=1e-6*T
      near((q.at(t+dt).x-q.at(t-dt).x)/(2*dt),q.at(t).velocity,5e-6)
    }
  }
})

test('Controller • the upper envelope is attainable and excludes an impossible stop',async()=>{
  const r=await loadRig('02-04')
  for(const duration of [2,3.6,4,7])for(const limit of [.3,.7,1.5])for(const accel of [.2,.9,2]){
    const c=reach(duration,limit,accel)
    const z=moveCheck({duration,limit,accel,v1:c.outer,v2:c.middle,v3:c.outer})
    near(z.q.end.x,c.maximum)
    assert.ok(z.q.peak<=limit+1e-9&&z.q.acceleration<=accel+1e-9)
  }
  near(reach(4,.7,.7).maximum,2.1)
  assert.ok(reach(3,.7,.7).maximum<1.99)
  assert.ok(!r.challenge!.check(r.defaults).pass)
  assert.ok(r.challenge!.check({v1:.7,v2:.6,v3:.7}).pass)
  assert.ok(!r.challenge!.check({v1:.7,v2:.61,v3:.7,duration:4.1}).pass)
})

test('Free bodies • interface pairs cancel while acceleration survives boundary changes',async()=>{
  const r=await loadRig('03-01')
  for(const angle of [-30,0,30,60])for(const pull of [0,10,30,60]) {
    const [both,instrument,sled]=[0,1,2].map(boundary=>sledBoundary({...r.defaults,angle,pull,boundary}))
    near(instrument.sumX+sled.sumX,both.sumX)
    near(instrument.sumY+sled.sumY,both.sumY)
    for(const b of [both,instrument,sled]){
      near(b.sumY,0)
      near(b.sumX/b.bodyMass,both.acceleration)
    }
  }
  near(sledBoundary(r.defaults).normal,102.72)
  assert.throws(()=>sledBoundary({...r.defaults,pull:800}),RangeError)
})

test('Cart • brake release and the work-energy identity at every intermediate time',()=>{
  const full=constantStop(12,2,36,2)
  near(full.stop,2/3);near(full.x,2/3)
  near(full.final,0);near(full.acceleration,0)
  for(let i=0;i<=40;i++){
    const z=brakeWork(12,2,.8,i/40)
    near(z.kinetic-z.E0,z.work)
    near(z.peak,60)
    near(z.duration,.8)
    near(z.mean,30)
  }
  near(brakeWork(12,2,1.6,1).peak,30)
  assert.throws(()=>constantStop(12,2,0,2),RangeError)
})

test('Impact • integrate force and velocity independently for every pulse shape',()=>{
  for(const profile of [0,1,2,3]){
    const v={mass:12,speed:2,duration:.5,profile}
    let impulse=0,stroke=0
    const n=8000
    for(let i=0;i<n;i++){
      const u=(i+.5)/n,dp=-24*pulse(profile,u).f/n
      stroke+=(2+(impulse+.5*dp)/12)*.5/n
      impulse+=dp
    }
    const r=stopPulse(v)
    near(r.mean,48)
    near(r.peak,[48,96,24*Math.PI,96][profile])
    near(r.velocity,0)
    near(r.J,-24)
    near(r.J,impulse,5e-8)
    near(r.stroke,stroke,5e-8)
    near(r.stroke,profile===3?1/3:.5)
  }
  assert.throws(()=>pulse(4,1),RangeError)
})

test('Material • nominal stress, gauge strain and unloading at and beyond first yield',()=>{
  const z=tensileReadings(6000,50e-6,.12e-3,100e-3)
  near(z.stress,120e6);near(z.strain,.0012)
  for(const peak of [0,.0008,.00125,.0025]){
    const end=tensileCycle(200e9,250e6,peak,1)
    near(end.stress,0)
    near(end.strain,Math.max(0,peak-.00125))
    for(let i=0;i<=100;i++){
      const q=tensileCycle(200e9,250e6,peak,i/100)
      near(q.strain,q.elastic+q.plastic)
      assert.ok(q.stress<=250e6+1e-6&&q.stress>=0)
    }
  }
  assert.throws(()=>tensileReadings(6,0,.1,.1),RangeError)
})

test('Compatibility • a slot engages continuously and both ties satisfy displacement and force balance',async()=>{
  const v=(await loadRig('05-03')).defaults
  for(const load of [0,1.5999,1.6,1.6001,6,10]){
    const q=tiePair({...v,load})
    near(q.threshold,1600)
    near(q.a+q.b,1000*load)
    near(q.a/32e6,q.delta)
    near(q.b/22.4e6,Math.max(0,q.delta-5e-5))
    assert.ok(q.b>=0)
  }
  const z=tiePair({...v,areaA:70,areaB:200,slack:0})
  near(z.a,z.b)
  near(z.a,3000)
})

test('Drive • independent annulus calculation, distinct mass, twist and stress constraints',async()=>{
  const r=await loadRig('05-04'),v=r.defaults
  const q=driveShaft(v)
  near(q.stress,63.66197723675813e6);near(q.degrees,3.64756261112416)
  assert.ok(!r.challenge!.check(v).pass)
  const b=driveShaft(r.challenge!.alternate)
  const J=Math.PI/2*(.016**4-.0128**4)
  near(b.J*1e12,J*1e12)
  near(b.twist,140*1.1/(80e9*J))
  near(b.stress,140*.016/J)
  near(b.mass,7800*1.1*Math.PI*(.016**2-.0128**2))
  near(b.degrees,1.8147099054057443)
  assert.ok(!r.challenge!.check({...r.challenge!.alternate,bore:70},true).pass)
  assert.ok(!r.challenge!.check({...r.challenge!.alternate,outer:30},true).pass)
  assert.throws(()=>driveShaft({...v,bore:100}),RangeError)
})
