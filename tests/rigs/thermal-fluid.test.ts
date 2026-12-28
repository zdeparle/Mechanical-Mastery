import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, pumpIntersection } from '../../src/rigs'
import { cylinder, gasProcess, pistonCycle, twoLeg } from '../../src/rigs/thermo'
import { colebrook, coolant, depthProbe, flowSplit, pipeLeg } from '../../src/rigs/fluids'

function near(x:number,y:number,err=1e-9){
  assert.ok(Math.abs(x-y)<=err*Math.max(1,Math.abs(y)),x+' vs '+y)
}
/** Integrate the mechanical work directly from the p,V samples. */
function workIntegral(sample:(t:number)=>{p:number;V:number},n=12000) {
  let w=0,last=sample(0)
  for(let i=1;i<=n;i++){
    const point=sample(i/n)
    w+=(point.V-last.V)*(point.p+last.p)/2
    last=point
  }
  return w
}

test('Piston • distinguish a pressure regulator from a sealed charge at the same temperature',async()=>{
  const v=(await loadRig('09-01')).defaults
  const a=cylinder(v),b=cylinder({...v,valve:1}),first=cylinder(v,0)
  near(first.p/1000,103.93078272691551)
  near(a.p,b.p/2)
  near(a.n,b.n/2)
  near(b.p,first.p)
  near(a.p-a.gauge,100000)
  assert.ok(a.gauge<0)
  near(cylinder({...v,temperature:600}).p,first.p)
})

test('Piston • first-law signs and independent p dV quadrature on all three paths',()=>{
  for(const ratio of [.6,.99999999,1,1.00000001,2,2.5])for(const process of [0,1,2]){
    const at=(t:number)=>gasProcess({ratio,process},t)
    const z=at(1),a=at(0)
    near(z.W,workIntegral(at,4000),1e-7)
    near(z.U,z.Q-z.W)
    if(process===0){near(z.U,0);near(z.T,300);near(z.p*z.V,a.p*a.V)}
    if(process===1){near(z.p,a.p);near(z.Q,3.5*.05*8.31446261815324*(z.T-300))}
    if(process===2){near(z.Q,0);near(z.p*z.V**1.4,a.p*a.V**1.4)}
  }
})

test('Piston • alternative isochoric–isothermal paths, identical endpoints, different heat',()=>{
  for(const temperature of [250,300,450,600])for(const ratio of [.6,1,1.5,2.5]){
    const a=twoLeg({temperature,ratio,order:0}),b=twoLeg({temperature,ratio,order:1})
    near(a.p,b.p);near(a.T,b.T);near(a.V,b.V);near(a.U,b.U)
    near(a.Q-b.Q,a.W-b.W)
    near(a.W,workIntegral(t=>twoLeg({temperature,ratio,order:0},t),8000),1e-7)
    near(b.W,workIntegral(t=>twoLeg({temperature,ratio,order:1},t),8000),1e-7)
  }
})

test('Stirling engine • gas, store, two reservoirs and entropy agree at every leg',()=>{
  for(const recovery of [0,.35,.9,1]){
    const v={hot:600,cold:300,recovery,ratio:2}
    const at=(t:number)=>pistonCycle(v,t)
    const first=at(0),end=at(1)
    near(first.p,end.p);near(first.V,end.V);near(first.T,end.T)
    near(end.W,86.44719482465969)
    near(end.work,end.W)
    near(end.work,end.heatIn-end.heatOut)
    near(end.W,workIntegral(at),1e-7)
    near(end.generated,end.heatOut/300-end.heatIn/600)
    near(end.U,0);near(end.store,0)
    assert.ok(end.generated>=0&&end.efficiency<=end.ceiling+1e-12)
    for(let i=0;i<=64;i++){
      const z=at(i/64)
      near(z.U,z.Q-z.W)
      near(z.U+z.store,z.fromHot-z.toCold-z.W)
    }
    if(recovery===1){near(end.generated,0);near(end.efficiency,.5)}
    if(recovery===.9){near(end.heatIn,204.073624467394);near(end.efficiency,.42360787706042746)}
  }
  for(const ratio of [1,.5])assert.throws(()=>pistonCycle({ratio,hot:600,cold:300,recovery:.8}),RangeError)
  assert.throws(()=>pistonCycle({ratio:2,hot:300,cold:300,recovery:.8}),RangeError)
})

test('Depth and continuity • zero-flow limits, density sensitivity and equal-volume split',async()=>{
  const v=(await loadRig('10-01')).defaults
  near(depthProbe(v).gauge,19620)
  near(depthProbe({...v,density:760}).head,2)
  near(depthProbe({...v,cover:-10},0).absolute,91325)
  const w=(await loadRig('10-02')).defaults
  const z=flowSplit(w)
  near(z.mass,.2)
  near(z.A,z.B)
  near(z.a/z.b,4)
  const u=flowSplit({...w,share:20})
  near(u.a,u.b)
  near(u.A+u.B,.0002)
  near(flowSplit({...w,flow:0}).a,0)
})

test('Pipe losses • Poiseuille benchmark, zero flow, transition and turbulent residual',async()=>{
  const v=(await loadRig('10-03')).defaults
  const zero=pipeLeg(v,0)
  near(zero.head,2);near(zero.power,0);assert.equal(zero.f,null)
  const z=pipeLeg({...v,flow:.5})
  assert.ok(z.reynolds<2300)
  // Δp = 128 μ L Q / (π D⁴) for fully developed laminar pipe flow.
  near(z.major*1000*9.81,128*.001*6*(.5/60000)/(Math.PI*.012**4))
  assert.ok(pipeLeg({...v,flow:1.5}).transitional)
  const real=pipeLeg(v)
  near(real.head,2+real.major+real.minor)
  near(real.power,.2*9.81*real.head)
  near(colebrook(100000,.0001),.01851386607747164)
  for(const Re of [4000,50000,1e6])for(const e of [0,.001,.05]){
    const f=colebrook(Re,e)
    assert.ok(f>0)
    near(1/Math.sqrt(f)+2*Math.log10(e/3.7+2.51/(Re*Math.sqrt(f))),0)
  }
  assert.throws(()=>colebrook(0,0),RangeError)
  assert.throws(()=>colebrook(50000,-.01),RangeError)
})

test('Pump • monotone numerical root against closed form, flat curve and infeasible lift',()=>{
  for(const [shutoff,fall,lift,rise] of [[10,.05,1,.075],[1,0,0,1],[2,1,2,0],[4,8e9,0,1e9]]){
    const z=pumpIntersection(shutoff,fall,lift,rise)
    near(z.flow,Math.sqrt((shutoff-lift)/(fall+rise)))
    near(z.head,shutoff-fall*z.flow**2)
    near(z.residual,0)
  }
  assert.throws(()=>pumpIntersection(1,1,2,1),RangeError)
  assert.throws(()=>pumpIntersection(1,0,0,0),RangeError)
})

test('Network • identical branch heads, conservation, power and the bypass paradox',async()=>{
  const v=(await loadRig('10-04')).defaults
  const zero=coolant(v,0)
  near(zero.power,0);near(zero.flow,0)
  let previous=coolant(v)
  near(previous.A*60000,6.8082,.00002)
  for(let bypass=1;bypass<=100;bypass++){
    const z=coolant({...v,bypass})
    const A=z.A*60000,B=z.B*60000,q=z.diverted*60000,total=z.flow*60000
    near(A+B+q,total)
    near(.12*A*A,.27*B*B)
    near(.18*(q/(bypass/100))**2,z.splitHead)
    near(z.head,.015*total**2+.12*A*A)
    near(z.head,12-.035*total**2)
    near(z.power*.65,z.head*9810*z.flow)
    assert.ok(z.flow>previous.flow&&z.A<previous.A&&z.B<previous.B)
    previous=z
  }
  near(previous.flow*60000,13.1438,.00001)
})
