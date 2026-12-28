import assert from 'node:assert/strict'
import {test} from 'node:test'
import motion from '../../src/course/guides/01'
import statics from '../../src/course/guides/04'
import beams from '../../src/course/guides/06'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'
const near=(a:number,b:number,tolerance=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tolerance,'Got '+a+' wanted '+b)
async function at(id:string,input:Record<string,number>){
  const r=await loadRig(id)
  return Object.fromEntries(r.solve(input).metrics.map(m=>[m.key,m.value]))
}
test('measuring motion before and after a reversal',async()=>{
  const first=await at('01-01',{speed:.75,seconds:4,sensor:1})
  near(first.raw,3000);near(first.display,3)
  const v=await at('01-02',{angle:120,speed:1.6,seconds:2})
  near(v.x,-1.6);near(Math.hypot(v.x,v.y),3.2);near(v.y,2.771,.001)
  const tray=await at('01-03',{reverse:2,out:1.2,back:.8,seconds:5})
  near(tray.x,0);near(tray.distance,4.8);near(tray.avgS,.96);near(tray.avgV,0)
  const parcel=await at('01-04',{height:.7848,release:3.1})
  near(parcel.arrival,3.5);near(parcel.miss,0);near(parcel.x,2.75);near(parcel.reading,3.25)
  near(parcel.speed**2,2*9.81*.7848)
})
test('statics by perpendicular distance, independent moment center and triangles',async()=>{
  const wrench=await at('04-01',{length:.25,force:80,angle:150,couple:-3})
  near(wrench.M,.125*80-3)
  const pin=await at('04-02',{load:400,span:4,position:5})
  near(-pin.left*4,400);near(pin.left+pin.right,400)
  const roof=await at('04-03',{span:3,height:2,load:800})
  near(roof.chord,300);near(roof.rafter,-Math.hypot(300,400));near(roof.support,400)
  const limit=await at('04-04',{position:3.8,height:2,mu:.45,push:260,load:600})
  near(limit.left,0);near(limit.right,800);near(limit.tip,260);near(limit.slide,360)
  near(limit.right*4,260*2+600*3.8+200*2)
})
test('sections checked from the other side, base-axis subtraction and buckling stress',async()=>{
  const cut=await at('06-01',{position:.25,load:120,cut:.6})
  near(cut.V,-30);near(cut.M,cut.right*.4)
  const section=await at('06-02',{flange:30,thickness:4,web:4,depth:30})
  near(section.y,23.5)
  const aboutBase=(4*30**3+30*(34**3-30**3))/3
  near(aboutBase-240*section.y**2,section.I);near(section.I,26500)
  const flat=await at('06-03',{edge:0}),edge=await at('06-03',{edge:1})
  near(flat.sag,3.125);near(edge.sag,.1953125);near(edge.stress,9.375);near(flat.stress/edge.stress,4)
  const mast=await at('06-04',{height:10,length:2,load:3,ends:0})
  const square=await at('06-04',{height:20,length:2,load:3,ends:0})
  near(mast.critical,1.645,.0005);near(square.critical,6.58,.0005)
  near(square.critical*1000/400,Math.PI**2*200000/(2000/(20/Math.sqrt(12)))**2)
})
test('twelve completion steps and their typed units',()=>{
  const answers=[2240/1000,.45*3.2,-1.2/6,3.5-.6,2-36*.2,750-450,750*.8,630/2.5,48-75,80+60*25,.1953125*.64,6.58/4]
  for(const [i,{finish:f}] of [...motion,...statics,...beams].entries()){
    near(f.answer,answers[i])
    const p=parseQuantity(String(f.answer)+' '+f.unit,f.unit)
    assert.ok('value' in p);near(p.value,answers[i])
  }
})
