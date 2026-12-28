import test from 'node:test'
import assert from 'node:assert/strict'
import { gearPair, loadRig, preloadBounds } from '../../src/rigs'
import { inputShape, printMode, pulley, releaseTrace, rotorDrive, toolheadResponse } from '../../src/rigs/vibration'
import { cyclicJoint, mountSweep } from '../../src/rigs/machine'

const near=(x:number,z:number,e=1e-9)=>assert.ok(Math.abs(x-z)<=e*Math.max(1,Math.abs(z)),x+' vs '+z)
const print={mass:.2,stiffness:80,damping:.02,amplitude:.4}

test('Rotation • angle from mean speed, reversal and constant radial acceleration',async()=>{
  const r=await loadRig('07-01')
  const z=pulley(r.defaults)
  near(z.angle/(2*Math.PI),.25*(300+450)/120)
  near(z.x,z.angle*.01)
  near(z.omega,15*Math.PI)
  const back={...r.defaults,rate:-1200,duration:.5}
  near(pulley(back,.5).velocity,0)
  near(pulley(back).x,0)
  const steady=pulley({...r.defaults,rate:0})
  near(steady.normal,steady.velocity**2/.01)
  near(steady.tangent,0)
})

test('Reflected inertia • drive work equals shaft and head kinetic energy',async()=>{
  const r=await loadRig('07-02'),z=rotorDrive(r.defaults)
  near(z.load*1e6,20)
  near(z.alpha,1500)
  near(z.a,15)
  near(z.speed,.3)
  near(z.energy,.06*z.omega*.02/2)
  near(z.energy,.5*.2*z.speed**2+.5*20e-6*z.omega**2)
  for(const radius of [5,9.5,10.5,25])assert.ok(rotorDrive({...r.defaults,radius}).a<z.a)
  assert.throws(()=>rotorDrive({...r.defaults,torque:0}),RangeError)
})

test('Ring-down • integrate m x″ + c x′ + k x = 0 independently to 120 ms',()=>{
  const z=printMode(print)
  near(z.fn,100.65842420897408);near(z.fd,100.63829051056106);near(z.resonance,100.61815278339388)
  near(printMode({...print,mass:.4}).fn,z.fn/Math.sqrt(2))
  assert.ok(z.resonance<z.fd&&z.fd<z.fn)
  const dt=.000002,b=.02*2*Math.sqrt(.2*80000)
  const acceleration=(x:number,v:number)=>(-80000*x-b*v)/.2
  let x=.0004,v=0
  for(let i=0;i<60000;i++){
    const a=acceleration(x,v)
    const next=acceleration(x+.5*dt*v,v+.5*dt*a)
    x+=dt*(v+.5*dt*a)
    v+=dt*next
  }
  near(x*1e3,toolheadResponse(print,.12).x*1e3,3e-6)
  near(toolheadResponse({...print,damping:0},1/z.fn).x*1e3,.4)
  near(releaseTrace({...print,mass:.25,stiffness:100}).error,0)
  assert.ok(releaseTrace({...print,damping:.05}).error>.01)
})

test('Input shaping • free cancellation and a periodic force satisfy distinct equations',async()=>{
  const v=(await loadRig('07-04')).defaults
  const q=inputShape(v)
  near(q.harmonic(95).amplitude*1e3,.21625204464883174)
  const exact=inputShape({...v,profile:2,delay:500/q.fd})
  near(exact.first+exact.second,1)
  near(exact.residual,0)
  for(const u of [.005,.01,.02,.1])near(exact.error(u),0)
  assert.ok(exact.harmonic(95).amplitude>0)
  const shifted=inputShape({...v,profile:2,delay:4.97})
  near(shifted.residual*1e3,.0002097615866182)
  near(shifted.harmonic(95).amplitude*1e3,.02007236056426)
  for(const f of [0,50,95,120,165]){
    const h=2e-6,omega=2*Math.PI*f,y=shifted.harmonic(f).at
    for(const t of [0,.005,.03]){
      const speed=(y(t+h)-y(t-h))/(2*h)
      const accel=(y(t+h)-2*y(t)+y(t-h))/h**2
      const force=.2*accel+2*.02*Math.sqrt(80000*.2)*speed+80000*y(t)
      const expected=2*(shifted.first*Math.cos(omega*t)+shifted.second*Math.cos(omega*(t-.00497)))
      near(force,expected,3e-6)
    }
  }
  for(let i=0;i<50;i++)assert.ok(Math.abs(q.error(q.settle+i*.001))<=.000020001)
  assert.throws(()=>inputShape({...v,damping:0}),RangeError)
})

test('Gears • extra mesh changes direction and work loss, tooth counts stay whole',async()=>{
  const r=await loadRig('08-01')
  const direct=gearPair(r.defaults),idler=gearPair({...r.defaults,idler:1})
  near(direct.out*30/Math.PI,-400)
  near(direct.outputTorque,11.52)
  near(direct.out,-idler.out)
  near(idler.outPower,.96*direct.outPower)
  for(const z of [direct,idler]){
    near(Math.abs(z.outputTorque*z.out)+z.loss,z.inPower)
    assert.ok(z.loss>=0)
  }
  near(gearPair({...r.defaults,efficiency:1}).loss,0)
  assert.throws(()=>r.solve({driver:20.2}),RangeError)
})

test('Mount • reciprocal K scatter, elastic stretch and contact switching',async()=>{
  const p=preloadBounds(24,.20,.2)
  near(p.nominal,12000);near(p.low,10000);near(p.high,15000)
  const a=await loadRig('08-02')
  near(a.solve({}).metrics[3].value,.04*12000/(200e9*58e-6)*1e6)
  near(a.solve({length:80}).metrics[3].value,2*a.solve({}).metrics[3].value)
  const b=await loadRig('08-03')
  for(const load of [0,8,15.99,16,16.01,23]){
    const [bolt,clamp,threshold]=b.solve({load}).metrics
    near(bolt.value-clamp.value,load)
    near(threshold.value,16)
    assert.ok(clamp.value>=0)
    if(load>=16)near(bolt.value,load)
    else near(bolt.value,12+.25*load)
  }
  assert.throws(()=>preloadBounds(12,.2,1),RangeError)
})

test('Mount fatigue • bound the entire tightening interval against a dense independent sweep',async()=>{
  const r=await loadRig('08-04')
  for(const torque of [10,20,24,35])for(const scatter of [0,10,30])for(const fraction of [.1,.25,.5]){
    const z=mountSweep({...r.defaults,torque,scatter,fraction})
    let min=Infinity,max=0,index=0
    for(let i=0;i<=1000;i++){
      const K=.20*(1+.01*scatter*(2*i/1000-1))
      const F=torque/(K*.010)
      const high=Math.max(12000,F+12000*fraction),low=Math.max(2000,F+2000*fraction)
      const stress=high/58,amp=(high-low)/116,mean=(high+low)/116
      min=Math.min(min,Math.max(0,high-12000))
      max=Math.max(max,stress)
      index=Math.max(index,amp/100+mean/800)
    }
    near(min,z.weak.remaining)
    near(max,z.strong.peak/1e6)
    near(index,z.worst.index,1e-8)
  }
  near(mountSweep(r.challenge!.answer).worst.index,.5765086206896552)
  near(mountSweep(r.challenge!.alternate).worst.index,.6854645593869733)
  const gap=cyclicJoint(0,.25,2000,12000)
  near(gap.remaining,0);near(gap.amplitude/1e6,5000/58)
  assert.throws(()=>cyclicJoint(0,.25,12000,2000),RangeError)
})
