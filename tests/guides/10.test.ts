import {test} from 'node:test'
import assert from 'node:assert/strict'
import guides from '../../src/course/guides/10'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

const near=(a:number,b:number,tol=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,a+' vs '+b)
async function read(i:number,v:Record<string,number>){
 const r=await loadRig(guides[i-1].id)
 return Object.fromEntries(r.solve(v).metrics.map(m=>[m.key,m.value]))
}
test('Recover the liquid height from two absolute tap pressures',async()=>{
 const v={density:930,depth:1.65,cover:-5.5}
 const r=await read(1,v);near(r.absolute,110.878445);near(r.head,1.047147962)
 near(1000*(r.absolute-(101.325-5.5))/(930*9.81),1.65)
 near((await read(1,{...v,depth:2.15})).gauge,guides[0].finish.answer)
})
test('Branch areas times reported mean velocities reconstruct the valve setting',async()=>{
 const v={boreA:12,boreB:18,share:37,flow:15.5}
 const r=await read(2,v)
 near(r.a,.845142221);near(r.b,.6395670861)
 const a=36*Math.PI*r.a,b=81*Math.PI*r.b
 near((a+b)*.06,15.5);near(a/(a+b),.37)
 near(guides[1].finish.answer/(100-guides[1].finish.answer),4/9)
})
test('Laminar pipe head agrees with independent Hagen–Poiseuille pressure drop',async()=>{
 const v={bore:18,length:9,flow:1.5,fittings:5,roughness:35,lift:.8}
 const r=await read(3,v)
 const q=.000025,dp=128*.001*9*q/(Math.PI*.018**4)
 near(r.major*9810,dp)
 near(r.Re,1768.388257,.00001);near(r.minor,.002459695)
 near(r.power,.1989864355)
 near((await read(3,{...v,lift:1.2})).power,guides[2].finish.answer)
})
test('Independent positive root, pressure closure and weight-flow power for the bypass',async()=>{
 const v={lossA:.16,lossB:.36,speed:90,bypass:25}
 const r=await read(4,v)
 const g=2.5+1/.6+.25/Math.sqrt(.18)
 near(r.flow,Math.sqrt(9.72/(.05+1/g**2)));near(r.flow,r.A+r.B+r.bypass)
 near(.16*r.A**2,.36*r.B**2);near(.16*r.A**2,.18*(r.bypass/.25)**2)
 near(r.head,.015*r.flow**2+.36*r.B**2);near(r.power*.65,9810*r.head*r.flow/60000)
 const z=await read(4,{...v,speed:99});near(z.power/r.power,1.1**3)
 near(z.flow,guides[3].finish.answer,.000001)
})
test('Chapter 10 completion steps and accepted units',()=>{
 const expected=[.930*9.81*2.15-5.5,100/(1+(18/12)**2),.1989864355+.4*.24525,10.15739376*1.1]
 for(const [i,g] of guides.entries()){
  const f=g.finish,p=parseQuantity(f.answer+' '+f.unit,f.unit)
  assert.ok('value' in p);near(p.value,expected[i],f.tolerance)
 }
})
