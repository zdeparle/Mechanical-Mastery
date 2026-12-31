import { Axon } from './axon'
import { readable } from './format'
import { gravity, radians } from './physics'
import { accent, gold, ink, iris, mint, muted, paper, part, tau, wash } from './plate'
import type { Plate } from './plate'
import type { Point, Values } from './types'
import type { sledBoundary, constantStop, brakeWork, stopPulse } from './forces'

type Body=ReturnType<typeof sledBoundary>
type Exposure={v:Values;time:number}
type Brake=ReturnType<typeof constantStop>&Exposure
type Energy=ReturnType<typeof brakeWork>&Exposure
type Pulse=ReturnType<typeof stopPulse>&Exposure&{forceAt:(u:number)=>number}

function note(p:Plate,column:-1|0|1,title:string,value:string,color=ink){
  const side=column<0?'left':column>0?'right':'center',x=480+440*column
  p.value(title,x,31,muted,26,side,276)
  p.value(value,x,75,color,36,side,289)
}
function seal(p:Plate,x:number,y:number,r:number){
  p.circle(x,y,r,wash,ink,1.6)
  p.circle(x,y,.78*r,paper,ink,1.1)
  p.circle(x,y,.62*r,ink)
  for(let k=0;k<5;k++){
    const angle=tau*k/5
    p.circle(x+.37*r*Math.cos(angle),y+.37*r*Math.sin(angle),1.35,paper)
  }
  p.circle(x,y,1.4,paper)
}

/** Carry the same instrument case between the pull test and the brake.
 * The connectors, shoulder screws and flanges belong to the case. The
 * vermilion plate is the interface across which the mount force acts. */
function instrument(a:Axon,x:number,base:number) {
  const p=a.p,e=p.explode,z=base+41*e
  if(e)for(const side of [-1,1]){
    for(const y of [-40,40])a.witness([x+side*79,y,base],[x+side*79,y,z])
  }
  a.block(x-94,-64,z,188,128,9,'hatched')
  a.block(x-65,-56,z+9,130,112,95)
  for(const side of [-1,1]){
    for(const y of [40,-40])a.screw(x+side*79,y,z+9,7,26*e)
  }
  a.plane([x+65,0,z+55],'right',()=>{
    p.box(-47,-39,94,78,paper,ink,6,1.6)
    for(let j=-30;j<=30;j+=8){
      p.box(-34,j,68,5,ink,ink,2,1)
      p.line(-31,j+4,31,j+4,muted,.9)
    }
    for(const i of [-40,40])for(const j of [-31,31])p.bolt(i,j,3)
  })
  a.plane([x,-56,z+104],'front',()=>{
    p.box(-60,6,120,82,paper,ink,5,1.8)
    for(const u of [-52,52])for(const v of [14,80])p.bolt(u,v,3)
    p.box(-42,13,82,31,wash,ink,3,1.4)
    p.box(-37,17,72,22,ink)
    p.line(-33,21,26,21,wash,.9)
    p.line(-33,24,13,24,wash,.8)
    seal(p,-25,66,15)
    seal(p,12,66,11)
    p.box(33,54,12,22,paper,ink,3,1.3)
    p.circle(39,61,3,ink)
    p.circle(39,70,3,part,ink,1)
  })
  a.block(x-69,-60,z+104,138,120,9,'hatched')
  a.block(x-66,-57,z+113,132,114,4)
  for(const i of [-1,1])for(const j of [-1,1])a.screw(x+55*i,46*j,z+117,5)
  a.plane([x,0,z+117],'top',()=>{
    p.box(-39,-40,78,80,wash,ink,5,1.5)
    p.box(-32,-32,64,64,paper,ink,4,1.3)
    for(let i=-24;i<=24;i+=6)p.line(i,-24,i,24,ink,1.4)
  })
}
function skids(a:Axon,x:number,z:number){
  for(const side of [51,-51]){
    a.block(x-113,side-17,z,226,34,9,'hatched')
    a.block(x-111,side-15,z+9,222,30,15)
    a.plane([x,side-15,z+16],'front',()=>{
      for(const s of [-78,-50,50,78])a.p.bolt(s,0,4)
    })
  }
}
function platform(a:Axon,x:number,z:number){
  const p=a.p,e=p.explode
  a.block(x-114,-75,z+24,228,150,24)
  a.block(x-116,-77,z+48,232,154,7,'hatched')
  a.plane([x,-75,z+35],'front',()=>{
    for(const k of [-102,102])p.bolt(k,0,5)
    for(let k=-80;k<=80;k+=20)p.box(k-6,-4,12,8,wash,ink,3,1.1)
  })
  for(const k of [-1,1]){
    for(const y of [51,-51])a.screw(x+k*105,y,z+55,5.8)
  }
  const mount=z+55+22*e
  for(const side of [-1,1])if(e){
    for(const y of [-40,40]){
      a.plane([x+79*side,y,z+55],'top',()=>p.circle(0,0,5,ink))
      a.witness([x+79*side,y,z+55],[x+79*side,y,mount])
    }
  }
  a.block(x-98,-68,mount,196,136,11,'study')
  if(e)for(const dx of [-79,79])for(const y of [-40,40]){
    a.plane([x+dx,y,mount+11],'top',()=>p.circle(0,0,4.5,ink))
  }
  instrument(a,x,mount+11)
  return mount
}

function clevis(a:Axon,x:number,degrees:number,force:number){
  const p=a.p,theta=radians(degrees),X=x+126,Z=89
  const ear=(y:number)=>{
    a.face([[x+100,y,47],[x+126,y,47],[x+139,y,83],[x+139,y,94],[x+131,y,103],[x+120,y,103],[x+112,y,95]],wash,4,-1.24)
  }
  a.block(x+93,-28,45,38,56,10)
  ear(11)
  // If the drive carries no tension, the free end falls away from the lug.
  const path=Array.from({length:32},(_,i):Point=>{
    const t=i/31
    const u=force?163*t*Math.cos(theta):104*t
    const h=force?163*t*Math.sin(theta):-83*t*t
    return a.q(X+u,0,Z+h)
  })
  p.path(path,ink,8)
  p.path(path,paper,4.2)
  p.path(path,ink,3,undefined,[3,4])
  a.tube([X,11,Z],[X,-11,Z],14,'hatched')
  ear(-11)
  a.tube([X,-11,Z],[X,-20,Z],10)
  a.plane([X,-20,Z],'front',()=>p.bolt(0,0,9))
  if(force){
    // A short solid head along the actual cable, projected from model space.
    p.arrow(...path[20],...path[31],'load',4.4)
  }
  return a.q(X,-20,Z)
}
function pullTest(p:Plate,v:Values,t:number,q:Body){
  const a=new Axon(p,472,397,1.26-.22*p.explode,[0,0,0],12)
  const x=-73,F=v.pull*t
  p.shadow(...a.q(x+24,0,-8),296,42,.52)
  a.block(-299,-104,-13,603,208,13,'hatched')
  for(let i=-285;i<300;i+=27){
    a.line([i,-103,0],[i,-93,0],muted,1)
    a.line([i,103,0],[i,93,0],muted,1)
  }
  skids(a,x,0)
  const mount=platform(a,x,0)
  const lug=clevis(a,x,v.angle,F)
  const [u,w]=a.q(x,-68,mount+6)
  const title=['Loaded sled','Instrument','Sled alone'][v.boundary]
  note(p,-1,title,readable(q.bodyMass)+' kg')
  note(p,0,F?'Cable · '+readable(v.angle)+'°':'Slack cable',readable(F,3)+' N',accent)
  note(p,1,'Acceleration',readable(q.acceleration,3)+' m/s²',gold)
  p.leader(1,[u,w],[61,471],'Mount')
  const callout=F&&v.angle>=0?352:168
  p.leader(2,lug,[767,callout],'Tow eye','right',125)
  if(v.boundary){
    const selected=v.boundary===1?a.q(x-64,-56,mount+96+41*p.explode):a.q(x-112,-75,34)
    p.line(104,108,...selected,paper,4)
    p.line(104,108,...selected,accent,1.8,[7,6])
    p.circle(...selected,5,part,paper,1.5)
  }
  const tail=a.q(-279,-78,66),head=a.q(-209,-78,66)
  p.line(...tail,...head,paper,6)
  p.arrow(...tail,...head,'motion',3.8)
}


// The arrows show translational equilibria and acceleration. Their offsets
// separate concurrent components for reading. No moment equation is implied.
function isolated(p:Plate,body:number){
  const includeSled=body!==1,includeCase=body!==2
  const y=includeSled?249:302
  if(includeSled){
    p.box(108,249,245,55,paper,ink,3,3)
    for(const dx of [120,271])p.box(dx,304,70,13,wash,ink,1,2)
    p.circle(353,255,10,paper,ink,3)
    p.box(132,239,159,10,part,ink)
  }
  if(includeCase){
    p.box(153,y-85,119,75,wash,ink,4,3)
    p.box(170,y-72,84,23,paper,ink,2)
    seal(p,183,y-31,10)
    p.box(132,y-10,159,10,body===1?part:paper,ink)
  }
  const upper=includeCase?y-97:224
  const outline:Point[]=[[95,upper],[375,upper],[375,328],[95,328],[95,upper]]
  p.path(outline,muted,1.7,undefined,[9,6])
}
function bodyDiagram(p:Plate,v:Values,q:Body,prior?:Body){
  const body=v.boundary
  note(p,-1,['Loaded sled','Instrument','Sled alone'][body],readable(q.bodyMass)+' kg')
  note(p,0,'Net force',readable(q.sumX,3)+' N')
  note(p,1,'Acceleration',readable(q.acceleration,3)+' m/s²',gold)
  isolated(p,body)
  const forces=q.forces,other=prior?.forces??[]
  const scale=120/Math.max(...[...forces,...other].map(([,x,y])=>Math.hypot(x,y)))
  p.line(478,118,478,477,muted,1)
  p.value('Force',503,137,muted,24,'left')
  for(const [x,n] of [[770,'x / N'],[922,'y / N']] as const)p.value(n,x,137,muted,25,'right')
  p.line(502,161,922,161,ink,1.4)
  const badge=(i:number,u:number,w:number,color:string)=>{
    p.circle(u,w,15,paper,color,1.7)
    p.value(String(i+1),u,w,color,23)
  }
  forces.forEach(([name,x,y],i)=>{
    const inward=name==='Floor'||name==='Mount'||name==='Instrument'
    const color=inward?mint:accent
    const [u,w]=name==='Cable'?[353,255]:name==='Weight'?[154,body===1?267:277]:
      name==='Floor'?[295,317]:name==='Mount'?[264,302]:[207,239]
    const sign=inward?-1:1
    const X=u+sign*x*scale,Y=w-sign*y*scale
    if(prior){
      const [,px,py]=other[i]
      p.ghost([[u,w],[u+sign*px*scale,w-sign*py*scale]])
    }
    if(inward)p.arrow(X,Y,u,w,'reaction',3.7)
    else p.arrow(u,w,X,Y,'load',3.7)
    if(x||y){
      if(name==='Cable')badge(i,X+21,Y,color)
      else badge(i,X,Y+(name==='Instrument'?-21:21),color)
    }
    const line=192+i*59
    badge(i,518,line,color)
    p.text(name,544,line,ink,24,'left',123)
    p.value(readable(x,2),770,line,color,26,'right',98)
    p.value(readable(y,2),922,line,color,26,'right',125)
  })
  p.line(502,406,922,406,ink,1.4)
  p.value('Sum',502,439,ink,26,'left')
  p.value(readable(q.sumX,3),770,439,ink,27,'right',143)
  p.value(readable(q.sumY,3),922,439,ink,27,'right',125)
  p.value('+x right    +y up',485,502,muted,24)
}
export function bodyPlate(p:Plate,v:Values,t:number,q:Body,prior?:Body){
  if(p.diagram)bodyDiagram(p,v,q,prior)
  else pullTest(p,v,t,q)
}


function track(a:Axon){
  const p=a.p
  for(const x of [-370,0,370]){
    p.shadow(...a.q(x,0,-4),110,22,.7)
    a.block(x-41,-106,-8,82,212,13,'hatched')
    for(const k of [-1,1])a.screw(x+k*27,-92,5,6)
  }
  a.block(-428,-72,5,856,144,14)
  for(const y of [51,-51]){
    a.block(-428,y-18,19,856,36,13,'hatched')
    a.line([-427,y-11,32],[427,y-11,32],ink,1)
  }
  for(const x of [-420,420]){
    a.block(x-8,-73,32,16,146,16)
    for(const y of [51,-51])a.screw(x,y,48,5)
  }
  // Outboard brake strip beside the two runners.
  for(const x of [-370,0,370])a.block(x-13,-93,5,26,20,15,'hatched')
  a.block(-428,-98,20,856,19,12,'dark')
  a.line([-427,-92,32],[427,-92,32],muted,1.2)
}
function shoe(a:Axon,x:number,z:number,on:boolean){
  const gap=on?0:10
  a.block(x-29,-101,z+22,58,26,17)
  a.block(x-15,-96,z+6+gap,30,16,16-gap,'hatched')
  a.block(x-23,-96,z+gap,46,17,6,'study')
  a.plane([x,-101,z+30],'front',()=>{
    for(const k of [-1,1])a.p.bolt(k*19,0,4.6)
    a.p.path([[-5,-3],[0,5],[5,-3]],accent,1,part)
  })
}
interface Run{
  x:number
  stroke:number
  velocity:number
  force:number
  span:number
  time:number
  saved?:number
  showWork?:boolean
}
function runout(p:Plate,d:Run) {
  const e=p.explode,a=new Axon(p,480,386+8*e,.952-.166*e,[0,0,0],11)
  const X=(x:number)=>-249+496*x/d.span
  const x=X(d.x),z=32+e*21
  track(a)
  if(e)for(const dx of [82,-82])a.witness([x+dx,-51,32],[x+dx,-51,z])
  skids(a,x,z)
  platform(a,x,z)
  shoe(a,x,z,d.force<0)
  const tape=(u:number)=>a.q(X(u),-101,-27)
  const start=tape(0),end=tape(d.span)
  const marker=tape(d.x)
  p.line(...start,...end,ink,2)
  const step=[.05,.1,.2,.25,.5,1,2,4,5,10].find(delta=>delta*(end[0]-start[0])/d.span>72)??10
  for(let i=0;i<=d.span*5/step+1e-7;i++){
    const [u,w]=tape(i*step/5)
    p.line(u,w,u,w+(i%5?6:13),ink,i%5?1:2)
    if(i%5===0)p.value(readable(i*step/5),u,w+34,muted,25)
  }
  p.value('m',end[0]+54,end[1]+34,muted,26)
  if(d.showWork){
    p.line(...start,...tape(d.stroke),mint,4.3,[6,5])
    p.line(...start,...marker,accent,5.5)
  }
  if(d.saved!==undefined){
    const [u,w]=tape(d.saved)
    p.ghost([[u-11,w-25],[u,w],[u+11,w-25],[u-11,w-25]])
  }
  const mark=a.q(x,-101,z+25)
  p.line(...mark,...marker,paper,5)
  p.line(...mark,...marker,accent,2,[7,5])
  p.path([[marker[0]-8,marker[1]-13],marker,[marker[0]+8,marker[1]-13]],accent,1.5,part)
  const [u,w]=tape(d.stroke)
  p.circle(u,w,5,paper,ink,1.8)
  if(d.force<0){
    const A=a.q(x-128,-70,z+62),B=a.q(x-221,-70,z+62)
    p.line(...A,...B,paper,7)
    p.arrow(...A,...B,'load',4)
  }
  if(d.velocity>1e-8){
    const A=a.q(x+139,69,z+66),B=a.q(x+186+8*d.velocity,69,z+66)
    p.arrow(...A,...B,'motion',4)
  }
  p.value('t = '+readable(d.time,3)+' s',45,506,muted,26,'left',225)
  p.value('x = '+readable(d.x,4)+' m',916,506,ink,26,'right',234)
}
function times(p:Plate,X:(t:number)=>number,T:number,n:number,y:number){
  for(let i=0;i<=n;i++){
    const t=T*i/n
    p.line(X(t),y,X(t),y+10,ink,1.7)
    p.value(readable(t,3),X(t),y+33,muted,25,'center',113)
  }
}
function probe(p:Plate,x:number,y:number,a:number,b:number){
  p.line(x,a,x,b,accent,2,[7,6])
  p.circle(x,y,8,part,paper,2)
}

export function brakePlate(p:Plate,q:Brake,prior?:Brake){
  const {v,time,x,final,stopped,stroke}=q
  const force=stopped?0:-v.brake
  if(!p.diagram){
    note(p,-1,'Velocity',readable(final,4)+' m/s',gold)
    note(p,0,'Brake',stopped?'Released':readable(force,3)+' N',stopped?muted:accent)
    note(p,1,'Loaded mass',readable(v.mass)+' kg')
    return runout(p,{x,velocity:final,stroke,force,time,span:Math.max(1.6,stroke,prior?.stroke??0),saved:prior?.x})
  }
  note(p,-1,'Net force',readable(force,3)+' N',accent)
  note(p,0,'Acceleration',readable(q.acceleration,4)+' m/s²',gold)
  note(p,1,'Velocity',readable(final,4)+' m/s',gold)
  p.box(158,265,209,51,paper,ink,3,3)
  p.box(185,218,155,47,wash,ink,2,2.4)
  for(const u of [177,307])p.box(u,316,40,13,ink,ink)
  p.arrow(329,410,329,329,'reaction',4)
  p.value('Normal',329,434,mint,25)
  p.arrow(207,317,207,398,'load',4)
  p.value('mg',207,427,accent,27)
  if(force){
    p.arrow(158,292,158-81*(-force)/(v.mass*gravity),292,'load',4)
    p.value('Brake',100,257,accent,24)
  }
  p.value(readable(v.mass)+' kg',264,291,ink,26)
  p.value(stopped?'Brake released':'Brake engaged',246,498,stopped?muted:accent,26)
  const T=Math.max(v.record,prior?.v.record??0),V=Math.max(v.speed,prior?.v.speed??0)
  const X=(s:number)=>467+406*s/T,Y=(v:number)=>399-225*v/V
  const trace=(d:Brake):Point[]=>{
    const end=Y(Math.max(0,d.v.speed-d.v.record*d.decel))
    return [[X(0),Y(d.v.speed)],[X(Math.min(d.v.record,d.stop)),end],[X(d.v.record),end]]
  }
  p.value('Velocity  /  m/s',X(0),133,muted,25,'left')
  p.value('Time  /  s',670,498,ink,26)
  const u=Math.min(time,q.stop)
  p.face([[X(0),Y(0)],[X(0),Y(v.speed)],[X(u),Y(final)],[X(u),Y(0)]],'#f0e6cd',9,-1,1,gold)
  p.path([[X(0),163],[X(0),Y(0)],[X(T),Y(0)]],ink,2)
  p.value(readable(V,3),X(0)-16,Y(V),muted,25,'right',74)
  p.value('0',X(0)-16,Y(0),muted,25,'right')
  if(prior)p.ghost(trace(prior))
  p.path(trace(q),ink,4)
  if(q.stop<=v.record)p.circle(X(q.stop),Y(0),6,paper,ink,2)
  times(p,X,T,2,399)
  probe(p,X(time),Y(final),162,399)
}


export function energyPlate(p:Plate,q:Energy,prior?:Energy){
  const velocity=-q.power/q.F
  if(!p.diagram){
    note(p,-1,'Brake setting',readable(q.F,3)+' N',accent)
    note(p,0,'Velocity',readable(velocity,4)+' m/s',gold)
    note(p,1,'Power on sled',readable(q.power,3)+' W')
    return runout(p,{x:q.x,velocity,force:velocity?-q.F:0,stroke:q.v.stroke,span:2,time:q.time,saved:prior?.x,showWork:true})
  }
  note(p,-1,'At entry',readable(q.E0,3)+' J')
  note(p,0,'Velocity',readable(velocity,4)+' m/s',gold)
  note(p,1,'Power on sled',readable(q.power,3)+' W',accent)
  const T=Math.max(q.duration,prior?.duration??0),P=Math.max(q.peak,prior?.peak??0)
  const X=(t:number)=>151+725*t/T,Y=(power:number)=>167-215*power/P
  const a:Point=[X(0),Y(-q.peak)],b:Point=[X(q.duration),Y(0)],now:Point=[X(q.time),Y(q.power)]
  // The two remaining parts of the negative power triangle have magnitudes
  // equal to energy already in the brake and energy still in translation.
  p.face([[X(0),Y(0)],a,now,[X(q.time),Y(0)]],'#f9e0d9',8,-.88,1.3,accent)
  p.face([[X(q.time),Y(0)],now,b],'#e8e8f1',8,.88,1.3,iris)
  p.path([[X(0),Y(-P)],[X(0),Y(0)],[X(T),Y(0)]],ink,2)
  p.value('Power  /  W',X(0),129,muted,25,'left')
  p.value('0',X(0)-17,Y(0),ink,25,'right')
  p.value(readable(-P,3),X(0)-17,Y(-P),ink,25,'right',111)
  if(prior)p.ghost([[X(0),Y(-prior.peak)],[X(prior.duration),Y(0)]])
  p.line(...a,...b,ink,4)
  p.line(X(0),Y(-P),X(T),Y(-P),muted,1)
  times(p,X,T,4,Y(-P))
  probe(p,...now,Y(0),Y(-P))
  p.value('Time  /  s',500,493,ink,26)
  for(const [x,txt,color,fill,angle] of [[44,'Absorbed',accent,'#f9e0d9',-.88],[677,'Remaining',iris,'#e8e8f1',.88]] as const){
    p.face([[x,480],[x+54,480],[x+54,506],[x,506]],fill,7,angle,1.3,color)
    p.text(txt,x+68,493,color,27,'left')
  }
}

function history(q:Pulse,X:(s:number)=>number,Y:(force:number)=>number,until:number){
  // Include the exact triangular peak and instantaneous cursor in the sampled
  // history. Force at the right end is the value immediately before release.
  const points:Point[]=[]
  for(let i=0;i<80;i++){
    const u=i/80
    if(u>=until)break
    points.push([X(u*q.v.duration),Y(q.forceAt(u))])
  }
  points.push([X(until*q.v.duration),Y(q.forceAt(until))])
  return points
}

export function pulsePlate(p:Plate,q:Pulse,prior?:Pulse){
  const t=q.time/q.v.duration
  if(!p.diagram){
    note(p,-1,'Mean magnitude',readable(q.mean,3)+' N')
    note(p,1,'Force on sled',readable(q.force,3)+' N',accent)
    const X=(s:number)=>366+228*s/q.v.duration,Y=(F:number)=>22-F*62/q.peak
    p.line(X(0),Y(0),X(q.v.duration),Y(0),ink,1.6)
    p.line(X(0),Y(-q.mean),X(q.v.duration),Y(-q.mean),muted,1.6,[6,5])
    p.path(history(q,X,Y,1),ink,3.5)
    p.value('F',337,30,ink,24)
    p.value('t',617,26,ink,24)
    p.circle(X(q.time),Y(q.force),7,part,paper,2)
    return runout(p,{x:q.x,stroke:q.stroke,velocity:q.velocity,time:q.time,force:q.force,
      span:Math.max(.68,q.stroke,prior?.stroke??0),saved:prior?.x})
  }
  note(p,-1,'Mean magnitude',readable(q.mean,3)+' N')
  note(p,0,'Impulse',readable(q.J,3)+' N·s',accent)
  note(p,1,'Peak magnitude',readable(q.peak,3)+' N')
  const T=Math.max(q.v.duration,prior?.v.duration??0),P=Math.max(q.peak,prior?.peak??0)
  const X=(s:number)=>154+726*s/T,Y=(F:number)=>167-219*F/P
  p.value('Force on sled  /  N',X(0),126,muted,25,'left')
  p.value('0',X(0)-16,Y(0),ink,25,'right')
  p.value(readable(-P,3),X(0)-16,Y(-P),ink,25,'right',110)
  p.face([[X(0),Y(0)],...history(q,X,Y,t),[X(q.time),Y(0)]],'#f9e0d9',8,-1,1.2,accent)
  p.path([[X(0),Y(-P)],[X(0),Y(0)],[X(T),Y(0)]],ink,2)
  p.line(X(0),Y(-P),X(T),Y(-P),muted,1)
  if(prior)p.ghost(history(prior,X,Y,1))
  p.path(history(q,X,Y,1),ink,4)
  p.line(X(0),Y(-q.mean),X(q.v.duration),Y(-q.mean),mint,3,[11,8])
  times(p,X,T,4,Y(-P))
  probe(p,X(q.time),Y(q.force),Y(0),Y(-P))
  p.line(44,494,103,494,mint,3,[11,8])
  p.text('Mean force',119,494,mint,26,'left')
  p.value('Time  /  s',511,494,ink,26)
  p.value('x = '+readable(q.x,4)+' m',915,494,ink,26,'right',238)
}
