import { Axon } from './axon'
import { cap, fmt, round } from './factory'
import { accent, ink, muted, paper, part, wash } from './plate'
import type { Plate } from './plate'
import type { Point } from './types'

interface LineState {
  low:number
  high:number
  x:number
  time:number
  baseline?:number
  velocity?:number
}
interface Sensor extends LineState { kind:'sensor'; speed:number; sensor:number }
interface Reversal extends LineState { kind:'reversal'; path:number; turn:number }
interface Gate extends LineState { kind:'gate'; sensor:number; path:number; height:number; gap:number; released:boolean; aligned:boolean; finished:boolean; target:number; flight:number }
type Experiment=Sensor|Reversal|Gate

function stand(a:Axon,x:number) {
  const p=a.p
  p.shadow(...a.q(x+8,0,0),101,21,.7)
  a.block(x-47,-92,0,94,184,10,'hatched')
  a.block(x-24,-66,10,48,132,39)
  a.plane([x,-66,10],'front',()=>{
    p.face([[-24,0],[-24,-32],[-19,-38],[19,-38],[24,-32],[24,0]],paper,0,0,1.6)
    p.face([[-19,0],[-16,-29],[16,-29],[19,0]],wash,3.6,-1.34,1.5)
  })
  for(const side of [-1,1])a.screw(x+side*33,-76,10,8)
}

/** Bed and shafts in millimeters of drawing geometry. The calibrated longitudinal
 * coordinate is projected from the same tick routine used for the numerical ruler. */
function belt(a:Axon,travel:number) {
  const p=a.p
  stand(a,-308);stand(a,308)
  a.block(-373,-70,42,746,140,35)
  for (const x of [-377,377])a.tube([x,71,74],[x,-71,74],35)
  a.block(-377,-71,100,754,142,9)
  a.face([[-377,-71,109],[377,-71,109],[377,71,109],[-377,71,109]],paper,0,0,2)
  const phase=((travel%29)+29)%29
  for(let x=-377+phase;x<375;x+=29) {
    a.line([x,-71,109],[x,71,109],ink,1.15)
    a.line([x+2,-71,109],[x+2,71,109],muted,.68)
  }
  a.block(-368,-77,46,736,7,46)
  a.plane([0,-77,74],'front',()=>{
    p.box(-350,-9,700,22,paper,ink,7,1.7)
    for(let x=-330;x<=330;x+=30){
      p.box(x-8,-6,16,16,wash,ink,4,1.4)
      p.line(x-5,-3,x+5,-3,ink,1)
    }
    for (const x of [-322,-260,-155,0,155,260,322]) p.bolt(x,20,4)
    p.line(-355,-14,355,-14,ink,1)
  })
  for (const x of [-377,377]) {
    a.tube([x,-71,74],[x,-86,74],28,'hatched')
    a.plane([x,-86,74],'front',()=>p.bearing(0,0,28,travel/35,true))
  }
}
function crate(a:Axon,x:number,z:number,size:number) {
  const p=a.p,w=106*size,d=94*size,h=76*size
  a.block(x-w/2,-d/2,z,w,d,h)
  a.plane([x,0,z+h],'top',()=>{
    p.line(-w/2,0,w/2,0,ink,1.45)
    p.box(-9,-d/2,18,d,paper,ink,0,1.25)
  })
  a.plane([x,-d/2,z+h],'front',()=>{
    p.box(-9,0,18,h,paper,ink,0,1.3)
    p.line(0,0,0,h,muted,.7)
    p.box(-.438*w,h*.25,.332*w,h*.39,paper,ink,0,1.5)
    for(let i=0;i<7;i++)p.box(-.409*w+i*w*.039,h*.296,i%2?1.2:2.1,h*.23,ink)
    for(const dx of [w*.212,w*.327]) {
      p.line(dx,h*.7,dx,h*.43,ink,2.4)
      p.path([[dx-3,h*.50],[dx,h*.43],[dx+3,h*.50]],ink,2)
    }
    p.line(w*.16,h*.74,w*.39,h*.74,ink,2)
  })
}
function pallet(a:Axon,x:number,z:number) {
  const p=a.p
  a.block(x-57,-63,z,114,126,14,'study')
  a.plane([x,-63,z+14],'front',()=>{
    p.box(-17,0,34,14,part,ink,0,1.4)
    p.path([[-7,3],[0,11],[7,3]],ink,1.3,ink)
  })
  for(const offset of [-48,48])a.screw(x+offset,-50,z+14,4.5)
}
function gateHardware(a:Axon,x:number,z:number,open:number) {
  const p=a.p
  const lift=a.p.explode*20
  a.block(x-43,-48,z+66+lift,86,150,13)
  for(const k of [-1,1]){
    a.block(x+k*42-4,-44,z,8,94,66+lift,'hatched')
    a.block(x+k*(21+31*open)-20,-44,z-6,40,94,6,'study')
    a.plane([x+k*42,-44,z+50],'front',()=>p.bolt(0,0,3.3))
  }
  a.screw(x,94,z+79+lift,7,a.p.explode*17)
}
export function drawConveyor(p:Plate,d:Experiment) {
  const isGate=d.kind==='gate',y=365+p.explode*(isGate?24:16)
  const a=new Axon(p,480,y,isGate?.91-.075*p.explode:.962-.108*p.explode,[0,0,0],15.5)
  const X=(distance:number)=>-326+(distance-d.low)*652/(d.high-d.low)
  const x=X(d.x),travel=x-X(0),e=p.explode
  const bed=109,deck=bed+e*36
  if(isGate){
    const gx=X(d.target)
    a.block(gx-39,79,0,78,30,8)
    a.block(gx-9,85,8,18,17,bed+14+38*d.height+71+e*49)
  }
  belt(a,travel)
  const base=bed+e*29
  if(e)for(const k of [-1,1])a.witness([x+k*42,-44,bed],[x+k*42,-44,base+29*e])
  if(d.kind!=='sensor')pallet(a,x,base)
  if(d.kind==='sensor'){
    // The highlighted marker travels with the encoder head below the parcel.
    a.block(x-6,-87,48,12,8,51,'study')
    a.block(x-6,-79,94,12,8,10,'study')
    crate(a,x,deck,.94)
  }else if(d.kind==='reversal'){
    crate(a,x,base+14+e*22,.73)
  }else{
    const gx=X(d.target),dropZ=base+14+38*d.height
    gateHardware(a,gx,dropZ,cap(d.flight*20))
    crate(a,gx,base+14+38*d.gap,.65)
    a.witness([gx,0,base+14],[gx,0,base+14+38*d.gap])
    if(d.released&&!d.finished) {
      const point=a.q(gx+79,-16,dropZ+9)
      p.arrow(...point,point[0],point[1]+48,'load',4)
    }
  }
  // Tick positions are projected into the plane passing through the encoder.
  const start=a.q(-326,-92,-14),finish=a.q(326,-92,-14)
  const tick=(s:number)=>a.q(X(s),-92,-14)
  p.line(...start,...finish,ink,1.8)
  const frequency=d.high-d.low>6?2:1
  for(let i=10*d.low;i<=d.high*10;i++){
    const [u,v]=tick(i/10),long=i%10===0
    p.line(u,v,u,v+(long?13:i%5===0?9:4),ink,long?1.9:1.2)
    if(i%(10*frequency)===0)p.value(fmt(i/10),u,v+32,i?ink:accent,25)
  }
  p.value('m',finish[0]+48,finish[1]+32,muted,25)
  const mark=tick(d.x),sensor=a.q(x,-92,d.kind==='sensor'?49:base+9)
  p.line(...sensor,...mark,paper,4)
  p.line(...sensor,...mark,accent,1.85,[6,5])
  p.path([[mark[0]-7,mark[1]-10],mark,[mark[0]+7,mark[1]-10]],accent,1,part)
  if(d.baseline!==undefined&&d.baseline>=d.low&&d.baseline<=d.high){
    const xx=tick(d.baseline)
    p.ghost([[xx[0],xx[1]-28],[xx[0],xx[1]+12]])
  }
  if(d.kind==='sensor'){
    p.label('Encoder',60,40,muted,25,'left')
    p.value(fmt(d.sensor===1?d.x:d.x*1000,d.sensor===1?3:1)+(d.sensor===2?' mm':' m'),60,86,ink,39,'left')
    p.label('Belt',488,40,muted,25)
    p.value(fmt(d.speed)+' m/s',488,86,ink,39)
    p.label('Tape',902,40,muted,25,'right')
    p.value(round(d.x,3)+' m',902,86,ink,39,'right')
    p.leader(1,a.q(-378,-86,74),[58,475],'Drive roller')
  } else if(d.kind==='reversal'){
    p.label('Displacement',58,42,muted,25,'left')
    p.value(fmt(d.x)+' m',58,89,ink,38,'left')
    p.label('Clock',483,42,muted,25)
    p.value(fmt(d.time)+' s',483,89,ink,38)
    p.label('Distance',901,42,muted,25,'right')
    p.value(fmt(d.path)+' m',901,89,ink,38,'right')
    const xx=a.q(X(d.turn),74,110)
    p.line(xx[0],xx[1]-34,...xx,accent,2.5)
    if(d.velocity){
      const s=d.velocity>0?1:-1
      const [u,v]=a.q(x,0,base+37+e*22)
      p.arrow(u+s*72,v,u+s*117,v+s*5,'motion',4)
    }
  }else {
    p.label('Position',52,46,muted,25,'left')
    p.value(fmt(d.sensor?d.x:d.path,3)+' m',52,89,ink,38,'left')
    p.label('Clock',52,449,muted,25,'left')
    p.value(fmt(d.time,3)+' s',52,497,ink,37,'left')
    const attach=a.q(X(d.target),0,base+14+38*d.height+80+e*20)
    const label:Point=[Math.max(380,Math.min(645,attach[0]-111)),Math.max(39,attach[1]-73)]
    p.leader(1,attach,label,'Chute','left',128)
    p.text(d.finished?(d.aligned?'Aligned':'Missed'):d.released?'In flight':'Gate closed',899,502,d.finished&&!d.aligned?accent:ink,30,'right')
  }
}
