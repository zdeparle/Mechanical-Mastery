import {test} from 'node:test'
import assert from 'node:assert/strict'
import guides from '../../src/course/guides/11'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

const near=(a:number,b:number,tol=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,a+' vs '+b)
async function read(i:number,v:Record<string,number>){
 const r=await loadRig(guides[i-1].id)
 return Object.fromEntries(r.solve(v).metrics.map(m=>[m.key,m.value]))
}
test('Four combinations of pad and contact improvements preserve 28 W',async()=>{
 const v={contact:.35,thickness:1.8,k:1.5,area:80,power:28,sink:39}
 for(const [contact,k,expected] of [[.35,1.5,53],[.2,1.5,48.8],[.35,3,50.9],[.2,3,guides[0].finish.answer]]){
  const r=await read(1,{...v,contact,k});near(r.source,expected)
  near(r.joint/contact,28);near(r.pad*k*.008/.0018,28)
 }
})
test('Independent fin and base terms close the prescribed heat load',async()=>{
 const v={h:28,fins:650,efficiency:.65,power:26,ambient:31}
 const r=await read(2,v)
 near(r.source,45.9168101);near(r.fins,17.64658635);near(r.fins+r.rise*.02*28,26)
 const low=await read(2,{...v,h:21});near(low.rise/r.rise,4/3);near(low.source,guides[1].finish.answer,.000001)
})
test('Signed radiation reverses upon swapping fixed temperatures',async()=>{
 const v={surface:45,surroundings:92,area:350,emissivity:.75}
 const r=await read(3,v),swap=await read(3,{...v,surface:92,surroundings:45})
 const factor=.75*.035*5.670374419e-8
 const q=factor*(318.15-365.15)*(318.15+365.15)*(318.15**2+365.15**2)
 near(r.net,q);near(r.emit,15.24996176);near(r.absorb,26.4622193)
 near(r.net,-swap.net);near((await read(3,{...v,emissivity:.3})).net,guides[2].finish.answer,.000001)
})
test('Powered cooldown closes energy balance at each time constant',async()=>{
 const v={h:25,fins:500,emissivity:0,power:12,ambient:24,start:72,duration:80,trace:0}
 let excess=40
 for(const duration of [40,80,120]){
  const r=await read(4,{...v,duration})
  near(r.tau,40);near(excess/(r.T-32),Math.E);near(r.net,12-r.air)
  near((r.T-32)*1.5,-r.net);excess=r.T-32
  if(duration===80)near(r.T,37.41341133)
 }
 near(32+excess,guides[3].finish.answer,.00001)
})
test('Chapter 11 finish steps accept signed power and Celsius units',()=>{
 const expected=[39+28*.275,31+26/(21*.06225),-11.21225754*.4,32+40*Math.exp(-3)]
 for(const [i,g] of guides.entries()){
  const f=g.finish,p=parseQuantity(f.answer+' '+f.unit,f.unit)
  assert.ok('value' in p);near(p.value,expected[i],f.tolerance)
 }
})
