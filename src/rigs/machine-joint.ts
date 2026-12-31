import { Axon, type P3 } from './axon'
import { fmt } from './factory'
import { joint, preloadBounds, transitionGap } from './physics'
import { accent, ink, iris, mint, muted, paper, part, tau, wash, type Plate } from './plate'
import type { Point, Values } from './types'

type Tightening={T:number,z:ReturnType<typeof preloadBounds>,k:number}
type Pull={applied:number,q:ReturnType<typeof joint>}
type Cycle=ReturnType<typeof import('./machine').mountSweep>
type Stress=(preload:number,t:number)=>number

/** Axial half-section. The mounting faces are cut on the shaft axes.
 * Fasteners are drawn whole by convention. Drawing units are 1/4 mm. */
const shank=20,bore=23,washer=42
function section(a:Axon,xs:number[],half:number,z:number,h:number,upper:boolean){
  const p=a.p,Z=z+h,depth=100
  const roof:P3[]=[[-half,0,Z]]
  for(const x of xs)for(let i=0;i<=24;i++){
    const u=i*Math.PI/24
    roof.push([x-bore*Math.cos(u),bore*Math.sin(u),Z])
  }
  roof.push([half,0,Z],[half,depth,Z],[-half,depth,Z])
  a.face(roof,paper)
  a.face([[half,0,z],[half,depth,z],[half,depth,Z],[half,0,Z]],wash,4.5,1.37,1.9)
  a.line([half,0,z+5],[half,depth,z+5])
  a.line([half,0,Z-5],[half,depth,Z-5])
  for(const x of xs){
    a.face([[x-bore,0,z],[x+bore,0,z],[x+bore,0,Z],[x-bore,0,Z]],wash,0,0,1)
    for(const d of [-1,1])a.line([x+d*(bore-3),0,z],[x+d*(bore-3),0,Z],muted,1)
  }
  for(let i=0;i<=xs.length;i++){
    const l=i?xs[i-1]+bore:-half,r=i===xs.length?half:xs[i]-bore
    const outline:P3[]=[[l,0,z],[r,0,z],[r,0,Z],[l,0,Z]]
    a.face(outline,paper,upper?6.3:5.1,upper?-.83:.82)
    for(const v of [l+2.3,r-2.3])a.line([v,0,z+2],[v,0,Z-2],ink,.92)
  }
  a.plane([half,depth/2,z+h/2],'right',()=>{
    p.box(-40,-h/2+11,80,h-22,paper,ink,5,1.1)
    p.box(-35,-h/2+15,70,h-30,wash,ink,4,1.2)
    if(h>38)p.hatch([[-34,17-h/2],[34,17-h/2],[34,h/2-17],[-34,h/2-17]],5,-1.18,ink,.86)
  })
}

function hexagon(a:Axon,x:number,z:number,h:number,r:number,angle:number){
  const face=(i:number,Z:number):P3=>[x+r*Math.cos(angle+i*tau/6),r*Math.sin(angle+i*tau/6),Z]
  for(let i=0;i<6;i++){
    const u=angle+(i+.5)*tau/6
    if(a.eye[0]*Math.cos(u)+a.eye[1]*Math.sin(u)<=0)continue
    const facet=[face(i,z),face(i+1,z),face(i+1,z+h),face(i,z+h)]
    a.face(facet,i%2?wash:paper,i%2?3.7:0,1.39,1.75)
    a.line(face(i,z+3),face(i+1,z+3),ink,1.1)
    a.line(face(i,z+h-2),face(i+1,z+h-2),ink,1.1)
  }
  a.face(Array.from({length:6},(_,i)=>face(i,z+h)),paper,0,0,1.8)
  a.plane([x,0,z+h],'top',()=>{
    a.p.circle(0,0,r*.83,paper,ink,1.15/a.s)
    a.p.circle(0,0,r*.74,paper,ink,.98/a.s)
  })
}

function collar(a:Axon,x:number,z:number){
  a.tube([x,0,z],[x,0,z+6],washer,'hatched')
  a.plane([x,0,z+6],'top',()=>{
    a.p.circle(0,0,washer-3,paper,ink,1.25/a.s)
    a.p.circle(0,0,bore-1,ink,ink,1.45/a.s)
  })
}

/** Split the shank at the bearing faces. The thread pitch keeps the
 * same phase through each visible stretch of the fastener. */
function stud(a:Axon,x:number,b:number,z:number,tip:number){
  b=Math.max(tip,b)
  if(z<=b)return
  a.tube([x,0,b],[x,0,z],shank,'study')
  if(z>tip+60)for(const k of [-4,0,4]){
    const y=-Math.sqrt(shank**2-k**2)
    a.line([x+k,y,Math.max(b,tip+55)],[x+k,y,z-1],ink,.86)
  }
  if(!a.p.reduced)for(let i=tip+2;i<Math.min(tip+59,z-2);i+=5.9){
    if(i<b-1)continue
    const thread:Point[]=[]
    for(let j=0;j<=14;j++){
      const u=a.p.azimuth*Math.PI/180-Math.PI+j*Math.PI/14
      thread.push(a.q(x+shank*Math.cos(u),shank*Math.sin(u),i+j*3/14))
    }
    a.p.path(thread,ink,1.23)
  }
}

/** Remove the nut below the washer and slide the bolt up its own bore.
 * Assembly travel has no relationship to the very small tensile extension.
 * When illustrating loss of contact the gap is only a symbol. */
function lowerHardware(a:Axon,x:number,e:number){
  const b=-57+115*e,nut=-38-72*e,w=-6-32*e
  if(e)a.witness([x,0,nut-9],[x,0,0])
  stud(a,x,b,nut,b)
  hexagon(a,x,nut,32,39,.095)
  a.plane([x,0,nut+32],'top',()=>a.p.circle(0,0,shank,ink))
  stud(a,x,nut+32,w,b)
  collar(a,x,w)
}
function fastener(a:Axon,x:number,h:number,lift:number,e:number){
  const z=h+lift+6+e*71,b=-57+115*e,w=h+lift+e*30
  if(e)a.witness([x,0,0],[x,0,z+23])
  stud(a,x,-32*e,w,b)
  collar(a,x,w)
  stud(a,x,w+6,z,b)
  hexagon(a,x,z,27,39,.04)
}

/** The socket, ratchet head and handle lift off together along Z.
 * Their angle does not purport to be a torque-to-turn calibration. */
function wrench(a:Axon,x:number,z:number,e:number){
  const p=a.p,angle=.275,y=0
  const Z=z+80*e
  if(e)a.witness([x,y,z],[x,y,Z])
  for(const [h,depth,r,m] of [[0,10,48,'hatched'],[10,29,47,'plain'],[39,6,45,'hatched'],[45,11,32,'plain']] as const)
    a.tube([x,y,Z+h],[x,y,Z+h+depth],r,m)
  const h=Z+77
  const axis=(s:number):P3=>[x+s*Math.cos(angle),y+s*Math.sin(angle),h]
  const tube=(s:number,t:number,r:number,kind:'plain'|'hatched'|'dark'='plain')=>a.tube(axis(s),axis(t),r,kind,1.65)
  tube(26,276,16)
  tube(78,90,17,'hatched')
  tube(119,212,18)
  for(let i=218;i<=270;i+=6){
    const [X,Y]=axis(i)
    a.line([X+4,Y-14,h+6],[X+2,Y-8,h+(i%12===2?14:11)],ink,1.25)
  }
  tube(272,287,21,'hatched')
  tube(287,427,25)
  if(!p.reduced){
    const c=Math.cos(angle),s=Math.sin(angle)
    const center=Math.atan2(a.eye[2],a.eye[0]*s-a.eye[1]*c)
    for(const d of [-1,1])for(let i=266;i<449;i+=8){
      const helix:Point[]=[]
      for(let j=-12;j<=12;j++){
        const u=center+j*Math.PI/24,t=i+d*j*1.7
        if(t<288||t>426)continue
        const [X,Y]=axis(t)
        helix.push(a.q(X+25*s*Math.cos(u),Y-25*c*Math.cos(u),h+25*Math.sin(u)))
      }
      p.path(helix,ink,.88)
    }
  }
  tube(427,435,26,'dark')
  tube(435,447,21,'hatched')
  tube(447,450,14)
  a.tube([x,y,Z+56],[x,y,Z+98],52)
  const start=p.azimuth*Math.PI/180-Math.PI
  for(const h of [59,92]){
    const line:Point[]=Array.from({length:32},(_,i)=>{
      const u=start+i*Math.PI/31
      return a.q(x+52*Math.cos(u),52*Math.sin(u),Z+h)
    })
    p.path(line,ink,1.3)
  }
  a.tube([x,y,Z+98],[x,y,Z+102],49,'hatched')
  a.plane([x,y,Z+102],'top',()=>{
    p.circle(0,0,42,paper,ink,2)
    for(let i=0;i<24;i++)p.at(0,0,i*tau/24,()=>p.line(0,-41,0,-36,ink,1.6))
    p.circle(0,0,35,wash,ink,1.4)
    p.circle(0,0,27,paper,ink,1.5)
    p.circle(0,0,13,wash,ink,2)
    p.circle(0,0,10,paper,ink,1)
  })
}

/** Scale an assembly from its physical extrema, including loose hardware. */
function frame(p:Plate,cx:number,cy:number,w:number,h:number,limits:P3[],elevation=19){
  const view=new Axon(p,0,0,1,[0,0,0],elevation)
  const projected=limits.map(q=>view.project(q))
  const xs=projected.map(q=>q[0]),ys=projected.map(q=>q[1])
  const l=Math.min(...xs),r=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys)
  const scale=Math.min(w/(r-l),h/(bottom-top))
  return new Axon(p,cx-scale*(l+r)/2,cy-scale*(top+bottom)/2,scale,[0,0,0],elevation)
}
function corners(x:number,X:number,y:number,Y:number,z:number,Z:number){
  return [x,X].flatMap(a=>[y,Y].flatMap(b=>[z,Z].map(c=>[a,b,c] as P3)))
}
function number(p:Plate,i:number,x:number,y:number){
  p.circle(x,y,17,paper,accent,2.1)
  p.value(String(i),x,y,accent,25)
}
function trialBolts(p:Plate,v:Values,c:Tightening,prior?:Tightening){
  const {T,z,k}=c,e=p.explode
  const L=v.length*4,h=L*.55,lift=44*e,xs=[-151,151]
  const socket=L+lift+6+e*71
  const limits=[
    ...corners(-235,235,0,100,0,L+lift),
    ...corners(-193,193,-42,42,-57-e*72,socket+27),
    ...corners(-204,-98,-52,52,socket+80*e,socket+104+80*e),
    ...corners(254,292,94,150,socket+46+80*e,socket+106+80*e)
  ]
  const a=frame(p,326,247,569,334,limits)
  for(const x of xs)lowerHardware(a,x,e)
  section(a,xs,235,0,h,false)
  section(a,xs,235,h+lift,L-h,true)
  if(e)for(const x of xs)a.witness([x,0,h],[x,0,h+lift])
  for(const x of xs)fastener(a,x,L,lift,e)
  wrench(a,xs[0],socket,e)
  p.value(fmt(T)+' N·m',45,38,ink,31,'left')
  p.value('L = '+fmt(v.length)+' mm',598,38,ink,27,'right')
  p.label('Bolt stretch',788,39,muted,25)
  const data=[[z.Klow,z.high],[z.Khigh,z.low]]
  const length=(F:number)=>F*1e6/k
  for(const [i,[K,F]] of data.entries()){
    const y=105+i*173,u=length(F)
    const pos=a.q(xs[i],-26,-22-e*72)
    p.leader(i+1,pos,[pos[0],453],'')
    number(p,i+1,682,y)
    p.value('K = '+fmt(K,4),718,y,ink,26,'left',210)
    p.value(fmt(u,2)+' µm',803,y+52,accent,33,'center',250)
    p.line(665,y+119,927,y+119,ink,1.5)
    for(let j=0;j<=12;j++){
      const x=665+262*j/12
      p.line(x,y+119,x,y+(j%2?110:105),ink,1.5)
    }
    p.box(665,y+90,262*u/300,12,part,accent,0,1)
    p.line(665,y+88,665,y+106,ink,2)
    if(prior){
      const v=(i?prior.z.low:prior.z.high)*1e6/prior.k,x=665+262*v/300
      p.line(x,y+77,x,y+108,ink,2,[4,4])
    }
  }
  p.value('0',665,427,muted,24,'left')
  p.value('300 µm',927,427,muted,24,'right')
  p.text(prior?'Dashed marks show saved stretches.':'Both bolts get the same torque.',480,507,muted,27)
}

function tensionDiagram(p:Plate,v:Values,c:Tightening,prior?:Tightening){
  const {T,z,k}=c,stretch=z.nominal/k*1e6
  const x=216,s=2.15,length=s*v.length,extra=s*stretch*.1,head=274-(length+extra)/2,end=head+length+extra
  const r=5*s
  p.label('Nominal stretch',x,34,muted,25)
  p.value(fmt(stretch,2)+' µm',x,77,accent,33)
  p.box(x-r,head,2*r,length+extra,paper,ink,0,2)
  p.box(x-20,head-15,40,15,paper,ink,1)
  p.box(x+11,head-15,9,15,wash,ink,1,1.35)
  p.line(x-11,head-15,x-11,head,ink,1.5)
  p.box(x-r,head+length,r*2,extra,part,accent,0,1)
  p.line(x,head-23,x,end+17,muted,1.4,[15,4,3,4])
  for(let i=0;i<7;i++)p.line(x-r,end-29+4*i,x+r,end-26+4*i,ink,1.15)
  p.line(115,head,x-31,head,muted,1.5)
  p.line(115,head+length,x+55,head+length,muted,1.8,[8,5])
  p.dim(125,head,125,head+length,'')
  p.value(fmt(v.length)+' mm',104,head+length/2,ink,24,'right',92)
  p.line(x+20,end,x+55,end,accent,2)
  if(z.nominal){
    p.arrow(x,head-20,x,head-59,'internal',3.5)
    p.arrow(x,end+5,x,end+44,'internal',3.5)
  }
  p.value('d = 10 mm',x+88,head+length/2,ink,24,'left')
  p.path([[x+78,head+length/2],[x+31,head+length/2],[x+r,head+length*.26]],ink,1.7)
  p.text('Stretch ×100',x,489,accent,27)
  const X=(K:number)=>523+392*(K-.1)/.30
  const Y=(F:number)=>397-266*F/36000
  const span=(T:number):Point[]=>Array.from({length:91},(_,i)=>{
    const K=.1+.30*i/90
    return [X(K),Y(preloadBounds(T,K,0).nominal)]
  })
  p.label('Nominal preload',719,34,muted,25)
  p.value(fmt(z.nominal/1000,3)+' kN',719,77,iris,33)
  p.line(523,122,523,397,ink,2)
  p.line(523,397,925,397,ink,2)
  for(const K of [.1,.2,.3,.4]){
    p.line(X(K),397,X(K),405,ink,1.8)
    p.value(fmt(K),X(K),433,muted,24)
  }
  for(const f of [0,12,24,36]){
    const y=Y(f*1000)
    p.line(517,y,523,y,ink,2)
    p.value(String(f),504,y,ink,24,'right')
    if(f>0)p.line(525,y,915,y,muted,1,[3,6])
  }
  p.value('kN',506,103,muted,23,'right')
  if(prior){
    p.ghost(span(prior.T))
    const K=(prior.z.Klow+prior.z.Khigh)/2
    p.circle(X(K),Y(prior.z.nominal),10,paper,muted,1.9)
  }
  p.path(span(T),iris,3.8)
  if(v.scatter>0)for(const [K,F] of [[z.Klow,z.high],[z.Khigh,z.low]]){
    p.line(X(K),Y(F),X(K),397,muted,1.6,[8,6])
    p.circle(X(K),Y(F),6,paper,ink,2)
  }
  p.line(X(v.factor),Y(z.nominal),X(v.factor),397,accent,1.7)
  p.circle(X(v.factor),Y(z.nominal),7.2,part,ink,2)
  p.text('Nut factor K',719,481,ink,28)
}
export function preloadDrawing(p:Plate,v:Values,c:Tightening,prior?:Tightening){
  if(p.diagram)tensionDiagram(p,v,c,prior)
  else trialBolts(p,v,c,prior)
}

function contactState(applied:number,q:Pull['q']){
  // At the threshold the faces have reached zero pressure. No gap has
  // developed yet. Above it use one constant symbolic break, never a
  // second stiffness law inferred from C.
  const open=transitionGap(applied*1000,q.threshold)>0
  return {open,name:open?'Open · gap symbolic':q.separated?'Just touching':'In compression'}
}

function cover(p:Plate,c:Pull,cx:number,cy:number,w:number,h:number){
  const H=160,half=175,lift=contactState(c.applied,c.q).open?26:0
  // Keep the base stationary on either side of first loss of contact.
  const a=frame(p,cx,cy,w,h,[
    ...corners(-half,half,0,100,0,H+26),...corners(-42,42,-42,42,-57,H+59)
  ],16)
  lowerHardware(a,0,0)
  section(a,[0],half,0,H/2,false)
  section(a,[0],half,H/2+lift,H/2,true)
  if(c.q.clamp>0){
    for(const k of [-1,1])a.line([k*bore,0,H/2],[k*half,0,H/2],mint,4)
  }
  fastener(a,0,H,lift,0)
  // The applied pair is concentric. Draw its two symmetric halves on
  // the member edges, leaving the bearing surfaces unobstructed.
  if(c.applied>0){
    const length=(21+41*c.applied/32)*w/500
    for(const side of [-1,1])for(const k of [-1,1]){
      const [u,y]=a.q(k*117,0,side>0?H+lift:0)
      p.arrow(u,y,u,y-length*side,'load',3.9)
    }
  }
}

function spring(p:Plate,x:number,y:number,end:number,color:string){
  // Zigzag stiffness symbols, each between its actual end conditions.
  const points:Point[]=[[x,y],[x,y+13]]
  for(let i=0;i<15;i++)points.push([x+(i%2===0?-16:16),y+13+(end-y-26)*(i+.5)/15])
  points.push([x,end-13],[x,end])
  p.path(points,color,3.8)
}
function springs(p:Plate,c:Pull,v:Values){
  const {applied,q}=c
  const {open}=contactState(applied,q)
  const beta=q.threshold>0?Math.min(1,applied*1000/q.threshold):1
  // Normalized closed-joint travel. The contact spring stops at free
  // length. Beyond that point leave a white break of fixed size.
  const at=224-48*beta-(open?19:0),floor=340,bar=16
  p.text('Two springs',718,39,ink,30)
  if(v.preload>0)p.ghost([[550,224],[886,224]])
  if(applied>0)p.arrow(718,at-bar,718,at-bar-53,'load',4.5)
  // Guides prevent the crosshead from rotating. The two symbols are
  // offset for clarity but represent springs on one common axis.
  for(const x of [556,880]){
    p.line(x,117,x,floor,muted,2)
    p.line(x+4,117,x+4,floor,muted,1)
  }
  p.box(553,at-bar,330,bar,paper,ink,1,2.6)
  for(const x of [556,880])p.box(x-5,at-bar-7,14,bar+14,wash,ink,1.5,1.9)
  p.box(553,floor,330,bar,paper,ink,1,2.6)
  for(let i=567;i<884;i+=14)p.line(i,floor+bar,i-10,floor+bar+11,muted,1.5)
  spring(p,616,at,floor,iris)
  spring(p,820,open?176:at,floor,mint)
  p.line(798,open?176:at,842,open?176:at,mint,4)
  p.value('Bolt',616,399,iris,26)
  p.value('Members',820,399,mint,26)
  p.value(fmt(q.bolt/1000,3)+' kN',616,436,ink,26,'center',188)
  p.value(fmt(q.clamp/1000,3)+' kN',820,436,ink,26,'center',188)
}

function freeBody(p:Plate,c:Pull){
  const {applied,q}=c
  p.text('Isolated cover',239,39,ink,30)
  const y=236,seat=308,axis=239
  p.face([[65,y],[413,y],[413,seat],[65,seat]],paper,7,-.83,2.6)
  p.box(axis-36,y,72,seat-y,paper)
  for(const i of [-1,1])p.line(axis+i*36,y,axis+i*36,seat,ink,1.9)
  p.box(axis-66,y-14,132,14,wash,ink,1,2)
  // Arrows acting on this member. Resultant of bolt bearing is centered
  // over the washer. Each symmetric applied and contact pair sums to the
  // stated total and has zero moment about the bolt axis.
  if(q.bolt>0){
    p.arrow(axis,y-123,axis,y-14,'internal',4.8)
    p.text('Bolt',axis,y-151,iris,26)
  }
  for(const k of [-1,1]){
    if(applied>0){
      const x=axis+126*k
      p.arrow(x,y,x,y-71,'load',4.1)
      p.value('F/2',x,y-103,accent,27)
    }
    if(q.clamp>0){
      const x=axis+98*k
      p.arrow(x,seat+62,x,seat,'reaction',4.1)
      p.value('Fc/2',x,seat+92,mint,25)
    }
  }
  if(!q.clamp)p.text('No contact force',axis,394,muted,26)
  p.value('F = '+fmt(applied,3)+' kN',axis,445,accent,28)
}

export function jointDrawing(p:Plate,c:Pull,v:Values,prior?:Pull){
  const {q,applied}=c
  const {open,name}=contactState(applied,q)
  if(p.diagram){
    freeBody(p,c)
    springs(p,c,v)
    p.text(open?'The gap marks lost contact. Its width is unknown.':'Bolt tension equals the pull plus the remaining clamp.',480,504,muted,26)
    return
  }
  cover(p,c,269,274,425,302)
  p.label('Preload',43,37,muted,25,'left')
  p.value(fmt(v.preload)+' kN',43,76,ink,30,'left')
  p.value('C = '+fmt(v.fraction,3),466,52,ink,27,'right')
  p.text(name,264,488,q.separated?accent:mint,29)
  // A common force scale exposes the balance at a glance. An unfilled
  // tick marks the comparison run, if present.
  const rows=[
    ['Pull',applied,accent,prior?.applied],
    ['Clamp',q.clamp/1000,mint,prior?prior.q.clamp/1000:undefined],
    ['Bolt tension',q.bolt/1000,iris,prior?prior.q.bolt/1000:undefined]
  ] as const
  for(const [i,[label,value,tone,before]] of rows.entries()){
    const x=543,y=59+i*153
    p.label(label,x,y,tone,25,'left')
    p.value(fmt(value,3)+' kN',x,y+44,ink,34,'left')
    p.line(x,y+91,912,y+91,muted,1.25)
    for(let tick=0;tick<=8;tick++)p.line(x+369*tick/8,y+91,x+369*tick/8,y+83,ink,1.25)
    const w=369*value/40
    p.box(x,y+64,w,14,tone)
    if(before!==undefined){
      p.line(x+369*before/40,y+62,x+369*before/40,y+82,ink,2.4,[4,4])
    }
  }
  p.value('0',543,488,muted,25,'left')
  p.value('40 kN',912,488,muted,25,'right')
}

function mountPair(p:Plate,v:Values,z:Cycle,t:number,pull:number,stress:Stress,prior?:Cycle){
  p.value('Pull',480,177,muted,26)
  p.value(fmt(pull/1000,2)+' kN',480,221,accent,32)
  const x0=405,y=335
  const Y=(q:number)=>y-4*q
  const trace=(lo:number,hi:number):Point[]=>Array.from({length:61},(_,i)=>[x0+i*2.5,Y((lo+(hi-lo)*(1-Math.cos(tau*i/60))/2)/1000)])
  p.line(x0,y,x0+150,y,muted,1.6)
  if(prior)p.ghost(trace(prior.min,prior.max))
  p.path(trace(z.min,z.max),accent,3.25)
  p.line(x0+150*t,y,x0+150*t,Y(pull/1000),ink,1.5,[4,5])
  p.circle(x0+150*t,Y(pull/1000),6.3,part,ink,1.7)
  p.value(fmt(100*t,1)+'%',480,366,muted,25)
  let anyOpen=false
  for(const [i,preload] of [z.loads.low,z.loads.high].entries()){
    const x=i?758:202
    const c={applied:pull/1000,q:joint(preload,v.fraction,pull)}
    const state=contactState(c.applied,c.q)
    anyOpen||=state.open
    p.label(i?'High preload':'Low preload',x,40,muted,25)
    p.value(fmt(preload/1000,3)+' kN',x,80,ink,31)
    cover(p,c,x,237,321,221)
    p.text(state.open?'Open':state.name,x,394,c.q.separated?accent:mint,28)
    p.value(fmt(stress(preload,t),2)+' MPa',x,438,iris,31)
  }
  p.text(anyOpen?'Gap widths are symbolic.':'Tensile stress at this point in the cycle',480,501,muted,26)
}

function cycleDiagram(p:Plate,z:Cycle,t:number,stress:Stress,prior?:Cycle){
  const worst=z.worst
  const max=worst.peak/1e6,min=max-2*worst.amplitude/1e6
  const X=(u:number)=>124+298*u
  const Y=(s:number)=>368-(s-min)*192/(max-min)
  const curve:Point[]=Array.from({length:101},(_,i)=>[X(i/100),Y(stress(worst.preload,i/100))])
  p.value('Bolt stress · MPa',255,36,muted,25)
  p.value('Preload '+fmt(worst.preload/1000,3)+' kN',255,82,ink,27)
  p.line(124,135,124,401,ink,1.8)
  p.line(124,401,422,401,ink,1.8)
  for(const bound of [max,min]){
    p.line(117,Y(bound),425,Y(bound),muted,1.5,[6,6])
    p.value(fmt(bound,2),108,Y(bound),ink,24,'right',96)
  }
  p.line(124,272,422,272,iris,2.2,[13,5,3,5])
  p.text('Mean',104,272,iris,23,'right')
  p.path(curve,ink,3.7)
  const now=stress(worst.preload,t)
  p.line(X(t),Y(now),X(t),401,muted,1.8,[7,5])
  p.circle(X(t),Y(now),6.9,part,ink,2)
  p.value('0',124,431,muted,24)
  p.value('100%',422,431,muted,24,'right')
  p.text('Cycle',273,431,ink,25)
  p.value('Amplitude · MPa',746,36,muted,25)
  p.value('Worst U = '+fmt(worst.index,4),746,82,accent,29)
  const hi=Math.max(100,25*Math.ceil(Math.max(...[...z.states,...(prior?.states??[])].map(s=>s.amplitude))/25e6))
  const A=(s:number)=>584+s*326/800,M=(s:number)=>401-247*s/hi
  p.line(584,139,584,401,ink,1.8)
  p.line(584,401,910,401,ink,1.8)
  p.line(A(0),M(100),A(800),M(0),muted,2.4,[9,8])
  p.value('100',568,M(100),muted,24,'right')
  if(hi>100)p.value(String(hi),568,M(hi),muted,24,'right')
  p.value('0',568,M(0),muted,24,'right')
  p.value('800',910,431,muted,24,'right')
  p.text('Mean · MPa',703,431,ink,25)
  const map=(c:Cycle['worst']):Point=>[A(c.mean/1e6),M(c.amplitude/1e6)]
  if(prior){
    p.ghost(prior.states.map(map))
    p.circle(...map(prior.worst),10,paper,muted,2.1)
  }
  p.path(z.states.map(map),iris,3.1)
  for(const c of z.states)p.circle(...map(c),5.2,paper,iris,2)
  p.circle(...map(worst),7.5,part,ink,1.9)
  p.text('At right, the filled point marks the largest U. The line is U = 1.',480,502,muted,25)
}
export function fatigueDrawing(p:Plate,v:Values,t:number,z:Cycle,pull:number,stress:Stress,prior?:Cycle){
  if(p.diagram)cycleDiagram(p,z,t,stress,prior)
  else mountPair(p,v,z,t,pull,stress,prior)
}
