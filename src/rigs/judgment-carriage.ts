import { Axon, type P3 } from './axon'
import { accent, ink, muted, paper, part, Plate, tau, wash } from './plate'
import type { Point } from './types'

/** Millimetre model shared by the four drawing studies. Contact widths,
 * datum spacing, guide strips and the pocket are entered at actual scale.
 * Mounting hardware and the longitudinal dimensions give the section
 * context only. Their sizes never enter a clearance calculation.
 */
type Body={width:number,pocket?:number}
type Guides={slot:number,strip?:number}
type Window={x:number,y:number,w:number,h:number}
export function view(p:Plate,bounds:P3[],rect:Window,elevation:number){
  const camera=new Axon(p,0,0,1,[0,0,0],elevation)
  const points=bounds.map(v=>camera.project(v)),X=points.map(q=>q[0]),Y=points.map(q=>q[1])
  const x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y)
  const s=Math.min(rect.w/(x1-x0),rect.h/(y1-y0))
  return new Axon(p,rect.x-(x0+x1)*s/2,rect.y-(y0+y1)*s/2,s,[0,0,0],elevation)
}

export function extent(x:number,y:number,z:number,Z:number):P3[]{
  const points:P3[]=[]
  for(const i of [-x,x])for(const j of [-y,y])for(const k of [z,Z])points.push([i,j,k])
  return points
}

/** Chamfer, drilled bore and the dark floor of a tapped hole. */
function hole(a:Axon,x:number,y:number,z:number,r:number){
  const p=a.p
  a.plane([x,y,z],'top',()=>{
    p.circle(0,0,r,paper,ink,.26)
    p.circle(0,0,r*.69,ink,ink,.24)
    if(!p.reduced)p.arc(0,0,r*.55,tau*.06,tau*.42,wash,.18)
  })
}

function guide(a:Axon,g:Guides,sign:number,e:number) {
  const half=g.slot/2,strip=g.strip??0,wall=32-half-strip
  const x0=sign<0?-32:half+strip
  const xs=sign<0?-half-strip:half
  const body=()=>{
    a.block(x0,-38,4,wall,76,11)
    for(const y of [-30,0,30])a.screw(x0+wall/2,y,15,1.9,e*7)
    if(!a.p.reduced)for(const s of [.13,.87])a.line([x0+wall*s,-37,15],[x0+wall*s,37,15],muted,.8)
  }
  const insert=()=>{
    if(!strip)return
    if(e)for(const y of [-22,22])a.witness([xs+strip/2,y,4],[xs+strip/2,y,4+e*7])
    a.block(xs,-38,4+e*7,strip,76,11,'hatched')
    for(const y of [-22,22])a.screw(xs+strip/2,y,15+e*7,1.55,e*6)
  }
  if(sign<0){body();insert()}else {insert();body()}
}

/** Allow sight of the rear and left walls only through the mouth of
 * the actual pocket. An unbroken floor remains three millimetres thick.
 */
function recess(a:Axon,x:number,z:number,width:number){
  const p=a.p,l=x-width/2,r=x+width/2
  const outline:Point[]=[a.q(l,-14,z),a.q(r,-14,z),a.q(r,14,z),a.q(l,14,z)]
  p.c.save()
  p.path(outline,ink,0)
  p.c.closePath()
  p.c.clip()
  a.face([[l,-14,z-10],[r,-14,z-10],[r,14,z-10],[l,14,z-10]],'#F39A7D',0)
  a.face([[l,14,z],[r,14,z],[r,14,z-10],[l,14,z-10]],'#C24624',4.3,-1.16)
  a.face([[l,-14,z],[l,14,z],[l,14,z-10],[l,-14,z-10]],'#D7522F',5.3,1.36)
  if(!p.reduced)for(let h=1;h<10;h+=1.2){
    a.line([l,14,z-h],[r,14,z-h],accent,.85)
    a.line([l,-14,z-h],[l,14,z-h],accent,.85)
  }
  p.c.restore()
  p.path([...outline,outline[0]],ink,2)
}

/** The printed body is always shown before insertion. Even when
 * limits overlap, no two solids are drawn occupying the same space.
 */
export function tongue(a:Axon,x:number,z:number,b:Body){
  const p=a.p,h=z+13,l=x-b.width/2,r=x+b.width/2
  a.face([[l,-23,z],[r,-23,z],[r,-23,h],[l,-23,h]],'#F46C46',0)
  a.face([[r,-23,z],[r,23,z],[r,23,h],[r,-23,h]],part,4.7,-1.12)
  a.face([[l,-23,h],[r,-23,h],[r,23,h],[l,23,h]],'#F77854')
  if(!p.reduced){
    for(let j=z+.55;j<h-.2;j+=.78){
      a.line([l,-23,j],[r,-23,j],accent,.72)
      a.line([r,-23,j],[r,23,j],accent,.75)
    }
    for(const s of [.46,1.05]){
      a.line([l+s,-23+s,h],[r-s,-23+s,h],accent,1)
      a.line([l+s,23-s,h],[r-s,23-s,h],accent,1)
      for(const u of [l+s,r-s])a.line([u,-23+s,h],[u,23-s,h],accent,1)
    }
  }
  if(b.pocket)recess(a,x,h,b.pocket)
  else {
    a.plane([x,0,h],'top',()=>{
      p.circle(0,0,9,part,ink,.4)
      p.circle(0,0,7.7,'#F57452',ink,.24)
      p.line(-13,0,13,0,muted,.24,[4,.8,.8,.8])
      p.line(0,-13,0,13,muted,.24,[4,.8,.8,.8])
    })
    hole(a,x,0,h,3.9)
  }
  for(const y of [-18.6,18.6])for(const u of [-12,12])hole(a,x+u,y,h,2.45)
}

export function carriage(p:Plate,rect:Window,g:Guides,b:Body){
  const e=p.explode,z=18+17*e,x=(b.width-g.slot)/2
  const a=view(p,[...extent(32,38,0,22),...extent(21,23,z,z+13)],rect,29)
  p.shadow(...a.q(0,-3,0),41*a.s,17*a.s)
  a.block(-32,-38,0,64,76,4,'hatched')
  guide(a,g,-1,e)
  for(const u of [-16,16]){
    a.line([u,-38,4],[u,38,4],muted,1)
    for(const y of [-31,31])hole(a,u,y,4,2.1)
  }
  a.line([0,-38,4],[0,38,4],muted,1.2,[14,5,3,5])
  guide(a,g,1,e)
  for(const u of [-g.slot/2,g.slot/2])for(const y of [-23,23])a.witness([u,y,15],[u,y,z])
  tongue(a,x,z,b)
  return {a,z,x,corner:a.q(x+b.width/2,-23,z) as Point}
}
