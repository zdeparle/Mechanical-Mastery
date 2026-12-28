import {test} from 'node:test'
import assert from 'node:assert/strict'
import guides from '../../src/course/guides/07'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

const near=(a:number,b:number,tol=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,a+' vs '+b)
async function read(i:number,v:Record<string,number>,t=1){
 const r=await loadRig(guides[i-1].id)
 return Object.fromEntries(r.solve(v,t).metrics.map(m=>[m.key,m.value]))
}
test('Pulley reversal has different net and gross angles',async()=>{
 const cmd={radius:12,speed:180,rate:-600,duration:.4}
 const turn=await read(1,cmd,.75),end=await read(1,cmd)
 near(turn.speed,0);near(turn.travel,.45*24*Math.PI);near(end.travel,(3-1)/2*.4*24*Math.PI)
 near(turn.travel-end.travel,.05*24*Math.PI)
 near((await read(1,{...cmd,radius:9})).travel,guides[0].finish.answer)
})
test('Motor work over the short pulse equals kinetic energy of shaft and carriage',async()=>{
 const r=await read(2,{mass:.16,radius:15,rotor:24,torque:.11,drag:.02,duration:15})
 near(r.speed,.3375);near(r.force,.16*r.speed/.015)
 near(.054+.036,.09);near(r.force*.015+24e-6*r.alpha,.09)
 const w=r.speed/.015
 near(.09*w*.015/2,.5*24e-6*w**2+.5*.16*r.speed**2)
 near(.16*guides[1].finish.answer**2,24)
 const sweep=await Promise.all([11.5,12,12.5,13].map(radius=>read(2,{mass:.16,radius,rotor:24,torque:.11,drag:.02,duration:15})))
 near(sweep[1].a,sweep[2].a,1e-10)
 assert.ok(sweep[0].a<sweep[1].a&&sweep[2].a>sweep[3].a)
})
test('Successive positive release peaks obey the free-decay envelope',async()=>{
 const v={mass:.18,stiffness:45,damping:.05,amplitude:.6}
 const r=await read(3,v)
 const w=Math.hypot(2*Math.PI*r.damped,r.decay)
 near(w,500);near(r.period,12.58210809);near(96*r.period/1000,1.208,.001)
 near((await read(3,v,r.period/120)).offset,.6*Math.exp(-25/r.damped))
 near(guides[2].finish.answer,120/r.damped,.000001)
})
test('Free residual and harmonic response test the two split weights independently',async()=>{
 const v={mass:.32,stiffness:72,damping:.035,frequency:75,force:1.5,delay:6.63}
 const single=await read(4,{...v,profile:0}),equal=await read(4,{...v,profile:1}),z=await read(4,{...v,profile:2})
 const f=2*Math.PI*75
 const x=1500/Math.hypot(72000-.32*f*f,2*.035*Math.sqrt(72000*.32)*f)
 near(single.steady,x)
 for(const r of [equal,z]){
  const a=r.first/100,b=1-a
  const ratio=Math.sqrt(1-4*a*b*Math.sin(f*.00663/2)**2)
  near(r.steady,ratio*x)
 }
 near(equal.residual,.02086027327);near(equal.steady,.00254381)
 near(z.residual,.00025827097);near(z.steady,.01638674951);near(z.duration,86.63)
 near(z.damped,75.44756402);near(z.first,52.74899957)
 near((await read(4,{...v,profile:2,force:3})).steady,guides[3].finish.answer,.000001)
})
test('Chapter 07 accepts the written finish answers and units',()=>{
 const answers=[.4*18*Math.PI,Math.sqrt(24/.16),120*2*Math.PI/Math.sqrt(500**2-25**2),2*.01638675]
 for(const [i,g] of guides.entries()){
  const f=g.finish,p=parseQuantity(f.answer+' '+f.unit,f.unit)
  assert.ok('value' in p);near(p.value,answers[i],f.tolerance)
 }
})
