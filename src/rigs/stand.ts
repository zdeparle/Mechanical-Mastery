import { Axon } from './axon'
import { fmt } from './factory'
import { accent,copper,dark,ink,iris,mint,muted,paper,part,slate,tau,wash } from './plate'
import type { Plate } from './plate'
import type { Point,Values } from './types'

/** Movable pin and roller. The mounting axes are parallel to Y. */
export function support(a:Axon,x:number,roller:boolean) {
  const p=a.p,e=p.explode
  p.shadow(...a.q(x,4,0),84,18,.85)
  a.block(x-52,-51,0,104,102,11,'hatched')
  for(const d of [-1,1]) {
    if(roller){
      a.tube([x+d*21,35,21],[x+d*21,-35,21],10)
      a.plane([x+d*21,-35,21],'front',()=>p.circle(0,0,4,paper,ink,1.6))
    } else {
      a.screw(x+d*39,37,11,7)
      a.screw(x+d*39,-37,11,7)
    }
  }
  a.block(x-36,-33,roller?31:11,72,66,roller?7:15)
  const z=roller?38:26
  for(const y of [17,-27]){
    const cap=z+6
    a.face([[x-31,y,z],[x-14,y,60],[x+14,y,60],[x+31,y,z]],paper,4.7,-1.27)
    a.face([[x+31,y,z],[x+14,y,60],[x+14,y+10,60],[x+31,y+10,z]],wash,3.8,1.2)
    a.face([[x-14,y,60],[x+14,y,60],[x+14,y+10,60],[x-14,y+10,60]],paper)
    a.line([x-24,y,cap],[x+24,y,cap])
    a.line([x,y,cap],[x,y,55])
  }
  a.tube([x,31,59],[x,-28-26*e,59],11,'hatched')
  a.plane([x,-29-26*e,59],'front',()=>p.bolt(0,0,9))
  if(e)a.witness([x,0,70],[x,0,70+48*e])
}
/** Two wide-flange guide wheels, a clamp saddle and a front-facing stage lamp. */
function lamp(a:Axon,x:number,z:number) {
  const p=a.p,e=p.explode
  for(const dx of [-23,23]) {
    a.tube([x+dx,16,z+12],[x+dx,-16,z+12],12)
    a.plane([x+dx,-16,z+12],'front',()=>p.bearing(0,0,12))
  }
  a.block(x-39,-24,z+23,78,48,11)
  if(e) for(const i of [-1,1])a.witness([x+i*28,0,z+34],[x+i*28,0,z+34+e*44])
  const b=z+34+e*44
  a.block(x-31,-20,b,62,40,48,'study')
  for(const dx of [-19,-8,3,14])a.line([x+dx,-12,b+48],[x+dx,13,b+48],ink,2.6)
  a.tube([x,-20,b+24],[x,-37,b+24],21,'hatched')
  a.plane([x,-37,b+24],'front',()=>{
    p.circle(0,0,20,paper,ink,2)
    p.circle(0,0,15,paper,ink,2.3)
    for(let i=0;i<4;i++)p.arc(0,0,6+i*2,-1.46,.51,ink,1.1)
    p.arc(0,0,11,1.92,3.12,ink,1.2)
    p.circle(-3,-5,2.4,ink)
  })
  return a.q(x,0,b+48)
}
function rail(a:Axon,x:number,z:number,length:number) {
  a.block(x,-15,z,length,30,23)
  a.line([x,-15,z+7],[x+length,-15,z+7],ink,1.45)
  a.line([x,-15,z+17],[x+length,-15,z+17],ink,1.5)
  a.face([[x,-15,z+8],[x+length,-15,z+8],[x+length,-15,z+16],[x,-15,z+16]],wash,3.8,-1.3,.7)
  for(let i=x+15;i<x+length-4;i+=37)a.plane([i,-15,z+12],'front',()=>a.p.circle(0,0,2.9,paper,ink,1.5))
}
export function overhangDrawing(p:Plate,v:Values,x:number,left:number,right:number) {
  const e=p.explode,a=new Axon(p,469,322,.99-.22*e,[0,0,0],17)
  const X=(d:number)=>(d-3)*131,A=X(0),B=X(v.span),beamZ=70+e*40
  support(a,A,false);support(a,B,true)
  rail(a,A-33,beamZ,852)
  const tip=lamp(a,X(x),beamZ+23)
  p.arrow(tip[0],Math.max(27,tip[1]-50),tip[0],tip[1]-9,'load',4.2)
  const labelX=tip[1]<99?tip[0]+(tip[0]<480?89:-89):tip[0]
  p.value(fmt(v.load)+' N',labelX,Math.max(28,tip[1]-76),copper,28)
  for(const [q,f,label] of [[A,left,'A'],[B,right,'B']] as const){
    const [u,y]=a.q(q,-36,0)
    const length=31+35*Math.abs(f)/Math.max(Math.abs(left),right)
    if(Math.abs(f)>1e-9)p.arrow(u,f>0?y+length+13:y+13,u,f>0?y+13:y+length+13,'reaction',4)
    p.value(label+'  '+fmt(f,1)+' N',Math.max(119,Math.min(841,u)),Math.min(509,y+102),mint,29,'center',205)
  }
  p.value('x  '+fmt(x)+' m',481,497,ink,30)
}
function rod(a:Axon,ax:number,az:number,bx:number,bz:number,y:number,r:number,highlight=false){
  const p=a.p
  a.tube([ax,y,az],[bx,y,bz],r,highlight?'study':'plain')
  for(const [x,z] of [[ax,az],[bx,bz]]) {
    a.tube([x,y+r,z],[x,y-r,z],r*1.48,highlight?'study':'hatched')
    a.plane([x,y-r,z],'front',()=>p.circle(0,0,r*.60,paper,ink,2))
  }
}
export function trussDrawing(p:Plate,v:Values,f:number,rafter:number,chord:number) {
  const e=p.explode,d=45*e
  const scale=Math.min(687/v.span,211/v.height)
  const a=new Axon(p,476,370,1,[0,0,0],18)
  const h=scale*v.height+59,l=scale*v.span/2
  support(a,-l,false);support(a,l,true)
  rod(a,-l,59,0,h,15+d,10)
  rod(a,0,h,l,59,-8-d*.4,10)
  rod(a,-l,59,l,59,-31-d,11,true)
  for(const [x,z] of [[-l,59],[0,h],[l,59]]){
    if(e)a.witness([x,33+d,z],[x,-68-d,z])
    const y=-47-81*e
    a.tube([x,e?y+42:35,z],[x,y,z],6,'hatched')
    a.plane([x,y,z],'front',()=>p.bolt(0,0,9))
  }
  const [u,y]=a.q(0,0,h+15)
  if(f>0)p.arrow(u,y-45,u,y-8,'load',4)
  p.value(fmt(f)+' N',u,y-67,copper,28)
  p.label('Each rafter',42,39,muted,25,'left')
  p.value(fmt(rafter,1)+' N',42,83,iris,35,'left')
  p.label('Tie',914,39,muted,25,'right')
  p.value('+'+fmt(chord,1)+' N',914,83,accent,35,'right')
  p.leader(1,a.q(0,-31-d,59),[457,461],'Tie')
}
export function stageDrawing(p:Plate,v:Values,r:{force:number,left:number,right:number,onset:boolean},outcome:string) {
  const e=p.explode,h=v.height*84,z=h+e*30
  const a=new Axon(p,498,361,Math.min(.99,298/(h+118+e*74)),[0,0,0],16)
  const A=-337,B=337,X=(x:number)=>A+x*168.5
  for (const x of [A,B]) {
    p.shadow(...a.q(x,0,0),75,21,.85)
    a.block(x-41,-55,0,82,110,13,'hatched')
  }
  for(const depth of [32,-32]){
    a.block(A-14,depth-7,13,702,14,13)
    for(let i=0;i<4;i++){
      rod(a,X(i),20,X(i+1),h-7,depth+6,6)
      rod(a,X(i+1),20,X(i),h-7,depth-7,6)
    }
    for(let i=0;i<=4;i++){
      const x=X(i)
      a.block(x-6,depth-20,17,12,15,h-16)
      for (const base of [19,h-6])a.plane([x,depth-20,base],'front',()=>p.bolt(0,0,6))
    }
  }
  if(e)for(const x of [A,B])a.witness([x,0,h],[x,0,z])
  a.block(A-27,-59,z,728,118,11)
  const tip=lamp(a,X(v.position),z+11)
  p.value(fmt(v.load)+' N',tip[0],Math.max(27,tip[1]-58),copper,28)
  p.arrow(tip[0],tip[1]-35,tip[0],tip[1]-5,'load',3.5)
  const [u,w]=a.q(A-27,-59,z)
  if(r.force)p.arrow(Math.max(33,u-100),w-9,u-6,w,'load',4)
  p.value(fmt(r.force,1)+' N',Math.max(95,u-58),w+32,copper,27,'center',164)
  for(const [x,N] of [[A,r.left],[B,r.right]]) {
    const [pos,Y]=a.q(x,-31,0)
    if(N>.00001)p.arrow(pos,Y+44+34*N/(v.load+200),pos,Y+13,'reaction',4)
    else p.circle(pos,Y,10,paper,accent,3)
    p.value(fmt(N,1)+' N',x===A?116:841,502,mint,27)
  }
  p.tag(r.onset?outcome:'Both feet planted',458,502,r.onset?accent:ink,28)
}
export function wrenchDrawing(p:Plate,O:number,y:number,x:number) {
  const L=x-O
  p.shadow((O+x)/2,y+31,L*.75,28,.57)
  p.box(O-71,y-72,142,144,paper,ink,17,2.6)
  p.box(O-65,y-66,130,132,paper,ink,14,1.2)
  for(const dx of [-52,52])for(const dy of [-52,52])p.bolt(O+dx,y+dy,9)
  p.face([[O+7,y-43],[O+50,y-24],[x+8,y-21],[x+24,y-10],[x+24,y+10],[x+8,y+21],[O+50,y+24],[O+7,y+43]],paper,0,0,2.5)
  p.face([[O+23,y+34],[O+50,y+18],[x+7,y+16],[x+24,y+8],[x+24,y+12],[x+8,y+22],[O+50,y+25]],wash,3.8,-1.29,1.3)
  p.box(O+55,y-13,L-84,26,paper,ink,12,1.5)
  p.box(O+60,y-8,L-94,16,wash,ink,8,1)
  p.hatch([[O+67,y-7],[x-41,y-7],[x-41,y+7],[O+67,y+7]],3.3,-1.24,muted,1)
  p.circle(O,y,50,paper,ink,2.8)
  p.circle(O,y,44,paper,ink,1.6)
  for(let i=0;i<42;i++)p.at(O,y,i*tau/42,()=>p.line(0,-44,0,-39,ink,1.5))
  p.circle(O,y,38,paper,ink,2)
  const hex:Point[]=Array.from({length:6},(_,i)=>[O+27*Math.cos(i*tau/6),y+27*Math.sin(i*tau/6)])
  p.face(hex,part,0,0,2.4)
  p.circle(O,y,18,paper,ink,2)
  p.circle(O,y,15,paper,ink,1.2)
  p.line(O-8,y,O+8,y,ink,1.6)
  p.line(O,y-8,O,y+8,ink,1.6)
  p.circle(x,y,14,wash,ink,2.5)
  p.circle(x,y,9,paper,ink,1.3)
}
