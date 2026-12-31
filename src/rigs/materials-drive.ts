import { Axon } from './axon'
import { readable } from './format'
import { transitionGap } from './physics'
import { accent, ink, iris, mint, muted, paper, part, tau, wash } from './plate'
import { reading } from './materials-tension'
import type { Plate } from './plate'
import type { Point, Values } from './types'
import type { driveShaft, tiePair } from './materials'

type Ties=ReturnType<typeof tiePair>
type Shaft=ReturnType<typeof driveShaft>
type Prior={v:Values;z:Shaft}
const takeup=(q:Ties)=>q.b/q.kB*1000

// The slot belongs to B. Its pin rides with the guided plate. Only the
// extension after contact moves the slot, while the pin moves at once.
function slot(p:Plate,freeLength:number,pin:number,shoulder:number){
  const width=shoulder+freeLength+26
  p.box(0,-25,width,50,paper,ink,21,2.4)
  p.box(6,-20,width-11,40,wash,muted,16,1)
  p.box(shoulder-12,-12,freeLength+24,24,ink,ink,12,1)
  if(freeLength>0){
    const remaining=shoulder+freeLength-pin
    if(remaining>0)p.line(pin+9,0,shoulder+freeLength+9,0,part,3.7)
  }
  p.line(shoulder+freeLength,-25,shoulder+freeLength,-16,accent,2)
}
function yoke(a:Axon,x:number,fixed:boolean) {
  const p=a.p
  if(fixed){
    p.shadow(...a.q(x+14,0,-127),103,22)
    a.block(x-33,-82,-131,101,188,15,'hatched')
    for(const u of [-20,54])a.screw(x+u,-64,-116,8)
  }
  a.block(x,-48,-116,38,146,232)
  a.plane([x+19,-48,0],'front',()=>{
    p.box(-13,-108,26,216,wash,ink,4,1.4)
    for(const i of [-92,-51,0,51,92])p.bolt(0,i,5)
  })
  for(const y of [-26,62])a.screw(x+19,y,116,7)
  for(const z of [-89,89]){
    a.tube([x+38,61,z],[x+48,61,z],19,'hatched')
    a.tube([x+48,61,z],[x+52,61,z],13,'dark')
  }
}
function pin(a:Axon,x:number,z:number){
  const p=a.p,e=p.explode
  const front=-15-e*56
  if(e)a.witness([x,18,z],[x,front,z])
  // The portion behind the eye is hidden until the pin clears its face.
  a.tube([x,Math.min(0,18-e*56),z],[x,front,z],12,'plain')
  a.tube([x,front,z],[x,front-5,z],12,'study')
  a.plane([x,front-5,z],'front',()=>{
    p.circle(0,0,7,paper,ink,1.5)
    p.line(-4,-2,4,2,ink,2)
  })
}
function linkage(p:Plate,v:Values,q:Ties,prior?:Ties){
  // Clear length runs from the fixed shoulder at −283 to the ferrule at 59.
  const ratio=130,scale=ratio*342/v.length
  const d=q.delta*1000*scale,b=takeup(q)*scale,g=v.slack*scale
  const a=new Axon(p,482,290,.902-.05*p.explode,[0,0,0],13)
  const moving=232+d,x=112+d
  yoke(a,-350,true)
  for(const z of [-89,89]){
    a.tube([-298,61,z],[moving,61,z],8)
  }
  for(const [label,z,end,area] of [['A',51,d,v.areaA],['B',-51,b,v.areaB]] as const){
    const R=Math.sqrt(area)*1.03
    a.tube([-312,0,z],[-297,0,z],25,'hatched')
    a.tube([-297,0,z],[-283,0,z],20)
    a.tube([-283,0,z],[65+end,0,z],R,'plain')
    a.tube([59+end,0,z],[70+end,0,z],21,'hatched')
    a.block(x-18,13,z-23,moving-x+18,18,46,'hatched')
    a.plane([70+end,0,z],'front',()=>slot(p,label==='B'?g:0,x-70-end,42))
    pin(a,x,z)
    const [u,w]=a.q(-139,0,z)
    p.circle(u,w,20,paper,ink,1.7)
    p.value(label,u,w,ink,26)
  }
  yoke(a,moving,false)
  for(const z of [-89,89])a.tube([moving+52,61,z],[361,61,z],8)
  a.tube([moving+38,0,0],[moving+61,0,0],17,'hatched')
  if(q.a+q.b>0)p.arrow(...a.q(moving+61,0,0),...a.q(moving+143,0,0),'load',4.5)
  if(prior){
    const was=232+prior.delta*1000*scale
    a.witness([was,-48,-115],[was,-48,116])
  }
  p.value('Travel and slack ×'+ratio,43,496,muted,25,'left',393)
  p.value(q.engaged?'B in tension':q.excess===0?'Pin just seated':'Slot open',918,496,q.engaged?iris:accent,27,'right')
}
function spring(p:Plate,x:number,X:number,y:number,loaded:boolean){
  const points:Point[]=[[x,y],[x+28,y]]
  for(let i=0;i<13;i++)points.push([x+28+(X-x-56)*(i+.5)/13,y+(i%2?22:-22)])
  points.push([X-28,y],[X,y])
  p.path(points,loaded?iris:ink,3.5)
}
function compatibility(p:Plate,v:Values,q:Ties,prior?:Ties){
  const x=559+201*q.delta*1000,start=516+201*takeup(q),end=x+155
  p.line(87,141,87,406,ink,4)
  for(let i=148;i<407;i+=15)p.line(87,i,67,i+10,muted,1.5)
  p.line(683,122,921,122,ink,3)
  p.line(683,416,921,416,ink,3)
  if(prior){
    const was=714+201*prior.delta*1000
    p.ghost([[was,129],[was,409]])
  }
  for(const y of [134,403])for(const dx of [-6,44])p.circle(end+dx,y,9,wash,ink,2)
  p.box(end-23,143,84,10,wash,ink)
  p.box(end-23,384,84,10,wash,ink)
  p.box(end,153,38,231,paper,ink,0,3)
  for(const y of [205,334])p.bolt(end+19,y,9)
  if(q.a+q.b>0)p.arrow(end+38,268,end+87,268,'load',4)
  spring(p,87,x-49,205,q.a>0)
  p.line(x-49,205,end,205,ink,3)
  p.circle(x,205,10,part,ink)
  spring(p,87,start,334,q.b>0)
  p.line(x,334,end,334,muted,4)
  p.at(start,334,0,()=>{
    slot(p,201*v.slack,x-start,43)
    p.circle(x-start,0,12,part,ink,1.6)
    p.circle(x-start,0,5,paper,ink,1)
  })
  p.value('A · '+readable(q.kA/1e6,3)+' kN/mm',277,146,ink,26)
  p.value('B · '+readable(q.kB/1e6,3)+' kN/mm',277,279,ink,26)
  p.value('Slot enlarged',562,389,muted,23)
  const gap=q.excess>=0?0:Math.max(0,v.slack-q.delta*1000)
  p.value('Travel '+readable(q.delta*1000,5)+' mm',44,475,ink,28,'left',395)
  p.value(q.engaged?'B in tension':q.excess===0?'First contact':'Gap '+readable(gap,5)+' mm',916,475,q.engaged?iris:accent,28,'right',369)
}
export function tiesPlate(p:Plate,v:Values,q:Ties,prior?:Ties){
  reading(p,-1,'Tie A',readable(q.a/1000,4)+' kN',iris)
  reading(p,0,'Pull',readable((q.a+q.b)/1000,4)+' kN',accent)
  reading(p,1,'Tie B',readable(q.b/1000,4)+' kN',iris)
  if(p.diagram)compatibility(p,v,q,prior)
  else linkage(p,v,q,prior)
}


function pillow(a:Axon,x:number){
  const p=a.p
  p.shadow(...a.q(x+10,0,-113),89,17,.65)
  a.block(x-35,-80,-107,70,160,13,'hatched')
  a.block(x-19,-48,-94,38,96,92)
  a.plane([x,-48,-54],'front',()=>{
    p.box(-14,-24,28,56,paper,ink,4,1.7)
    p.line(-8,-12,8,-12,muted,1.5)
    p.line(-8,17,8,17,muted,1.5)
  })
  for(const dx of [-20,20])a.screw(x+dx,-62,-94,7)
  a.tube([x-20,0,0],[x+20,0,0],49,'hatched')
  a.tube([x+20,0,0],[x+24,0,0],39)
  a.tube([x+24,0,0],[x+28,0,0],33,'dark')
}

function coupling(a:Axon,x:number,angle:number,r:number,inner:number){
  const p=a.p,e=p.explode
  a.tube([x-27,0,0],[x-23,0,0],64,'hatched')
  a.tube([x-23,0,0],[x,0,0],68)
  a.plane([x,0,0],'right',()=>{
    p.circle(0,0,64,paper,ink,1.6)
    p.circle(0,0,58,wash,ink,1.4)
    p.circle(0,0,41,paper,ink,1.4)
    p.at(0,0,-angle,()=>{
      p.face([[-3,-67],[-3,-55],[0,-51],[3,-55],[3,-67]],part,0,0,1.2)
    })
  })
  // Bolt centers turn with their own end face. The input leads, measured
  // counterclockwise as seen from the input end looking down the shaft.
  for(let i=0;i<6;i++){
    const t=i*tau/6-angle,y=49*Math.cos(t),z=-49*Math.sin(t)
    if(e){
      a.plane([x,y,z],'right',()=>p.circle(0,0,5,ink))
      a.witness([x,y,z],[x+22*e,y,z])
      a.tube([x+3*e,y,z],[x+22*e,y,z],4,'hatched',1.2)
    }
    a.tube([x+22*e,y,z],[x+22*e+7,y,z],8,'hatched',1.6)
    a.plane([x+22*e+7,y,z],'right',()=>p.bolt(0,0,7,-angle))
  }
  const end=x+12
  a.tube([x,0,0],[end-3,0,0],32,'hatched')
  a.tube([end-3,0,0],[end,0,0],29)
  a.plane([end,0,0],'right',()=>{
    p.circle(0,0,22,paper,ink,1.4)
    p.circle(0,0,r,paper,ink,1.8)
    if(inner)p.circle(0,0,inner,ink)
    p.at(0,0,-angle,()=>{
      p.line(0,-Math.max(4,inner),0,-26,accent,3)
    })
  })
  for(const t of [angle-.066,angle+.066]){
    a.line([x-22,-68*Math.sin(t),68*Math.cos(t)],[x,-68*Math.sin(t),68*Math.cos(t)],part,3.6)
  }
}
function shaftView(p:Plate,v:Values,t:number,q:Shaft,maximum:number,prior?:Prior){
  // Axial and radial distances use the same drawing scale. The coupling
  // graduations and the stripe both use the true relative shaft rotation.
  const half=262*v.length,R=.262*v.outer,inner=R*v.bore/100
  const e=p.explode,state=new Axon(p,471,245,.965-.098*e,[0,0,0],14)
  const L=-half-12-26*e,U=half+82+26*e
  pillow(state,L-60)
  coupling(state,L,0,R,inner)
  if(e)state.witness([L+12,0,0],[-half,0,0])
  state.tube([-half,0,0],[half,0,0],R)
  const stripe=Array.from({length:71},(_,i):Point=>{
    const angle=q.twist*i/70
    return state.q(-half+2*half*i/70,-R*Math.sin(angle),R*Math.cos(angle))
  })
  p.path(stripe,part,2.2)
  pillow(state,half+22)
  if(e)state.witness([half+50,0,0],[U-27,0,0])
  coupling(state,U,q.twist,R,inner)
  if(v.torque*t)state.plane([U+15,0,0],'right',()=>p.spin(0,0,86,.4,-2.45,'load',3.6))
  for(const [x,label] of [[L,'Output'],[U,'Input']] as const){
    const [u,w]=state.q(x,0,97)
    const inward=x===L?Math.min(99,Math.max(0,149-w)*3.25):0
    p.value(label,u+inward,Math.max(119,w-(x===U?21:2)),ink,25)
  }
  const limit=[6,12,18,30,45,60,90].find(degrees=>degrees>=maximum)??90
  const X=(n:number)=>347+514*n/limit
  p.value('Lag · 2° limit',44,442,muted,25,'left')
  p.value(limitValue(q.degrees,2,4)+'°',44,486,accent,35,'left')
  p.line(X(0),459,X(limit),459,ink,2)
  for(let i=0;i<=30;i++){
    const at=i*limit/30,x=X(at)
    p.line(x,459,x,i%5?465:473,ink,i%5?1:2)
    if(i%10===0)p.value(readable(at,2)+'°',x,500,ink,25)
  }
  p.line(X(2),428,X(2),475,mint,3.4)
  if(prior)p.ghost([[X(prior.z.degrees)-10,434],[X(prior.z.degrees),459],[X(prior.z.degrees)+10,434]])
  const x=X(q.degrees)
  p.path([[x-10,428],[x,457],[x+10,428]],accent,1.6,part)
}

function shearSection(p:Plate,v:Values,q:Shaft,prior?:Prior){
  const x=216,y=278,R=125,r=R*v.bore/100
  p.circle(x,y,R,paper,ink,3)
  p.c.save()
  p.c.clip()
  p.hatch([[x-R,y-R],[x+R,y-R],[x+R,y+R],[x-R,y+R]],8,-1,ink,1)
  p.c.restore()
  if(r)p.circle(x,y,r,paper,ink,3)
  p.line(x-R-19,y,x+R+19,y,muted,1.5,[17,6,4,6])
  p.line(x,y-R-14,x,y+R+14,muted,1.5,[17,6,4,6])
  p.line(x+r,y,x+R,y,part,6)
  // At a cut normal to +x, the traction is tangent to the circle.
  if(q.stress)for(let i=0;i<=3;i++){
    const radius=r+(R-r)*i/3
    if(!radius||i>0&&(R-r)<45&&i!==3)continue
    p.arrow(x+radius,y,x+radius,y-radius*.62,'internal',3.1)
  }
  p.value('OD '+readable(v.outer,3)+' mm',x,444,ink,26)
  p.value(q.inner?'Bore '+readable(q.inner*1000,3)+' mm':'Solid section',x,489,ink,26)
  const xMax=Math.max(v.outer,prior?.v.outer??0)/2
  const yMax=Math.max(72,q.stress/1e6*1.06,(prior?.z.stress??0)/1e6*1.06)
  const X=(r:number)=>519+357*r/xMax,Y=(stress:number)=>365-207*stress/yMax
  p.value('Shear  /  MPa',519,131,muted,25,'left')
  const bore=X(q.inner*500)
  if(r){
    p.box(519,158,bore-519,Y(0)-158,wash)
    p.line(bore,158,bore,Y(0),muted,1.4,[6,6])
    if(bore-519>92)p.value('Bore',(bore+519)/2,262,muted,24)
  }
  p.path([[519,154],[519,365],[876,365]],ink,2)
  p.line(519,Y(65),876,Y(65),mint,2.5,[10,6])
  p.value('65',500,Y(65),mint,25,'right')
  p.value('0',500,Y(0),ink,25,'right')
  const segment=(s:Shaft,d:Values):Point[]=>[
    [X(s.inner*500),Y(s.stress/1e6*(d.bore/100))],[X(d.outer/2),Y(s.stress/1e6)]
  ]
  if(prior)p.ghost(segment(prior.z,prior.v))
  const [A,B]=segment(q,v)
  p.line(...A,...B,iris,5)
  p.circle(...A,6,paper,iris,2.7)
  p.circle(...B,8,part,paper,2)
  p.value('0',X(0),397,ink,24)
  p.value(readable(xMax,3),X(xMax),397,ink,24)
  p.value('Radius  /  mm',693,421,ink,25)
  p.value('J = '+readable(q.J*1e12,2)+' mm⁴',693,488,ink,27)
}

function limitValue(value:number,bound:number,places:number){
  const n=readable(value,places)
  return transitionGap(value,bound)>0&&n===String(bound)?'> '+bound:n
}

export function shaftPlate(p:Plate,v:Values,t:number,q:Shaft,maximum:number,prior?:Prior){
  if(!p.diagram){
    reading(p,-1,'Applied torque',readable(v.torque*t,3)+' N·m')
    reading(p,0,'Span',readable(v.length,4)+' m')
    reading(p,1,'Shaft mass',readable(q.mass,4)+' kg')
    shaftView(p,v,t,q,maximum,prior)
  }else{
    reading(p,-1,'Surface shear',limitValue(q.stress/1e6,65,3)+' MPa',transitionGap(q.stress,65e6)>0?accent:iris)
    reading(p,0,'Lag',limitValue(q.degrees,2,4)+'°',transitionGap(q.degrees,2)>0?accent:ink)
    reading(p,1,'Shaft mass',readable(q.mass,4)+' kg')
    shearSection(p,v,q,prior)
  }
}
