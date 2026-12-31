import {beamCut} from '../../src/rigs/beams'
import type {Rig} from '../../src/rigs/types'
import type {Illustration,Values,View} from '../storyboard'
import {section} from './engravedSection'
import {extent,pedestal,pinEnd,trackStock,turning} from './fixtureNotes'
import {
  arrow,colors as C,dot,field,header,label,mix,opacity,path,phase,
  shape,smooth,value,viewport,type Pen,type Point
} from './pen'

/** The live rail includes solved plots at plate y = 324.5 and below for these
 * loads. Clip just past the reaction tails (maximum y = 307.6) before drawing
 * either prediction. Keep the carriage, force, section and actual readouts. */
function railOnly(c:Pen,rig:Rig,v:Values,t:number,view:View){
  viewport(c,0,149,1280,415,()=>rig.draw(c,1280,720,v,t,{view}))
}

export const cutBeforeWheel:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'One meter span   /   weightless track','Follow the cut toward the load')
  railOnly(c,rig,v,smooth(p,.02,.375),'machine')
  label(c,'Model both wheels as one point load at the carriage center.',640,595,31,C.grey,'center')
}

export const moveCarriage:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Same load   /   one meter span','Move the carriage toward the roller')
  const t=smooth(p,.03,.56)
  const position=mix(.5,v.position,t)
  railOnly(c,rig,{...v,position},mix(.5,v.cut,t)/v.cut,'machine')
  label(c,'Carriage   '+position.toFixed(2)+' m',640,594,34,C.ink,'center','mono')
}

export const leftOfWheel:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Cut to the left of the load','Use the free body on the left')
  railOnly(c,rig,v,1,'diagram')
  label(c,'Carriage   '+v.position.toFixed(2)+' m',640,548,37,C.ink,'center','mono')
}

function cutMoment(c:Pen,x:number,y:number){
  const pts:Point[]=Array.from({length:47},(_,i)=>{
    const a=.68-3.49*i/46
    return [x+72*Math.cos(a),y+72*Math.sin(a)]
  })
  path(c,pts,C.violet,4.5)
  for(const n of [43,46]){
    const [u,w]=pts[n],[a,b]=pts[n-4]
    const dx=u-a,dy=w-b
    path(c,[[a-dy*.42,b+dx*.42],[u,w],[a+dy*.42,b-dx*.42]],C.violet,4)
  }
}

export const freeRail:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Positive directions   /   right face','Keep the piece to the left of the cut')
  const {V,left,right}=beamCut(v.load,v.position,v.cut)
  const A=131,B=1149,y=335,X=(u:number)=>mix(A,B,u)
  const a=X(v.position),x=X(v.cut)
  const isolate=smooth(p,.365,.505),forces=smooth(p,.16,.29)
  opacity(c,1-isolate,()=>{
    pedestal(c,A,y)
    pedestal(c,B,y,true)
    trackStock(c,x,B+20,y)
    pinEnd(c,B,y)
    arrow(c,[a,206],[a,y-18],C.warm,'load',6,22)
    label(c,value(v.load)+' N',a+27,224,35,C.warm,'left','mono')
    opacity(c,forces,()=>{
      arrow(c,[B,525],[B,y+86],C.teal,'reaction',5,21)
      label(c,value(right)+' N',B,570,36,C.teal,'center','mono')
    })
  })
  trackStock(c,A-15,x,y)
  pinEnd(c,A,y)
  opacity(c,forces,()=>{
    const end=mix(y+86,y+21,isolate)
    arrow(c,[A,end+104],[A,end],C.teal,'reaction',5.3,21)
    label(c,value(left)+' N',A,end+150,36,C.teal,'center','mono')
  })
  opacity(c,isolate,()=>{
    section(c,[[x-14,y-14],[x,y-14],[x,y+14],[x-14,y+14]],'#f8a57c',6,1,C.warm,C.warm,2)
    path(c,[[x,y-156],[x,y-23]],C.warm,2.5,[7,6])
    label(c,'Cut',x+25,y-133,33,C.warm)
    extent(c,A,x,583,v.cut)
  })
  opacity(c,smooth(p,.52,.69),()=>{
    arrow(c,[x,y+2],[x,y+111],C.violet,'internal',5.5,23)
    label(c,'V = +'+value(V)+' N',x+119,416,40,C.violet,'left','mono')
    cutMoment(c,x,y)
    label(c,'M',x+116,286,40,C.violet,'left','display')
  })
  opacity(c,smooth(p,.80,.91),()=>{
    label(c,'Positive shear points down.',x+119,491,34,C.ink)
  })
}

export const momentBalance:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Moment equilibrium   /   left piece','Turn about the cut itself')
  const A=138,x=A+965*v.cut,y=345
  const {V,M,left}=beamCut(v.load,v.position,v.cut)
  trackStock(c,A-21,x,y)
  pinEnd(c,A,y)
  path(c,[[x,y-131],[x,y+196]],C.warm,2.5,[9,8])
  dot(c,x,y,9,C.warm)
  label(c,'Cut',x,183,35,C.warm,'center','display')
  arrow(c,[A,y+142],[A,y+21],C.teal,'reaction',5.5,21)
  label(c,value(left)+' N',A+27,y+110,36,C.teal,'left','mono')
  arrow(c,[x,y+11],[x,y+132],C.violet,'internal',5.5,21)
  label(c,'V',x+25,y+106,37,C.violet,'left','display')
  const l=752
  opacity(c,smooth(p,.10,.21),()=>{
    label(c,'Shear arm',l,204,34,C.violet)
    label(c,'0 m',1203,204,35,C.violet,'right','mono')
  })
  opacity(c,smooth(p,.29,.43),()=>{
    turning(c,340,251,55,false,C.teal,smooth(p,.28,.43))
    label(c,'Pin arm',l,293,34,C.teal)
    label(c,value(v.cut)+' m',1203,293,35,C.teal,'right','mono')
    extent(c,A,x,579,v.cut,C.teal)
  })
  opacity(c,smooth(p,.43,.55),()=>{
    cutMoment(c,x,y)
    label(c,'M',x+82,236,35,C.violet,'left','display')
  })
  opacity(c,smooth(p,.59,.69),()=>{
    path(c,[[l,354],[1217,354]],C.rule)
    label(c,'M = '+value(left)+' N × '+value(v.cut)+' m',l,420,35,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.80,.91),()=>{
    label(c,'= '+value(M)+' N·m',l,495,42,C.violet,'left','mono')
    label(c,'Counterclockwise',l,560,33,C.violet)
  })
}

export const slopeUnits:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Before the point load   /   constant shear','Read the slope of the moment graph')
  const a=145,y=499,w=497,h=248
  const {V,M}=beamCut(v.load,v.position,v.cut)
  label(c,'Moment  /  N·m',a,193,33,C.ink)
  path(c,[[a,y-h-26],[a,y],[a+w+35,y]],C.ink,2.8)
  path(c,[[a,y-h],[a+w,y-h],[a+w,y]],C.grey,2,[7,8])
  label(c,'0',a-25,y+23,30,C.grey,'right','mono')
  label(c,value(M),a-20,y-h,33,C.violet,'right','mono')
  label(c,value(v.cut),a+w,y+37,33,C.teal,'center','mono')
  label(c,'Cut position  /  m',a+143,y+82,32,C.ink,'center')
  path(c,[[a,y],[a+w,y-h]],C.ink,5)
  const rise=smooth(p,.10,.31)
  const run=smooth(p,.27,.47)
  arrow(c,[a+w,y],[a+w,y-rise*h],C.violet,'load',5,19)
  arrow(c,[a,y],[a+w*run,y],C.teal,'load',5,19)
  const x=971
  opacity(c,rise,()=>label(c,value(M)+' N·m',x,229,41,C.violet,'center','mono'))
  opacity(c,run,()=>{
    path(c,[[x-162,278],[x+162,278]],C.ink,3)
    label(c,value(v.cut)+' m',x,328,41,C.teal,'center','mono')
  })
  opacity(c,smooth(p,.41,.55),()=>{
    label(c,'= '+value(V)+' N',x,429,46,C.ink,'center','mono')
  })
  const u=phase(p,.55,.92)
  dot(c,a+w*u,y-h*u,8,C.ink)
  opacity(c,smooth(p,.56,.69),()=>label(c,'The slope equals V.',x,541,37,C.ink,'center','display'))
}

export const jumpAtLoad:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'At the point load   /   right-hand reading','A step in shear, a corner in moment')
  const {left,V,M}=beamCut(v.load,v.position,v.position)
  const l=159,r=728,x=mix(l,r,v.position),s=294,m=554
  path(c,[[l,s],[r,s]],C.grey,2)
  path(c,[[x,189],[x,576]],C.warm,2.8,[9,8])
  label(c,'V',58,236,43,C.violet,'left','display')
  path(c,[[l,s-64],[x,s-64]],C.violet,5.5)
  path(c,[[x,s+64],[r,s+64]],C.violet,5.5)
  dot(c,x,s-64,11,C.violet)
  dot(c,x,s-64,6,C.paper)
  dot(c,x,s+64,10,C.violet)
  label(c,'+'+value(left)+' N',l+15,s-99,32,C.violet,'left','mono')
  label(c,value(V)+' N',r,s+25,32,C.violet,'right','mono')
  const right=807
  opacity(c,smooth(p,.025,.15),()=>{
    label(c,'Just to the right',right,225,36,C.ink,'left','display')
    label(c,'V = '+value(V)+' N',right,289,42,C.violet,'left','mono')
    dot(c,x,s+64,14,C.warm)
    dot(c,x,s+64,7,C.paper)
    dot(c,x,s+64,5,C.violet)
  })
  opacity(c,smooth(p,.24,.36),()=>{
    label(c,'New load arm',right,368,32,C.ink)
    label(c,value(v.load)+' N × 0 m = 0 N·m',right,418,31,C.warm,'left','mono')
  })
  const shape=smooth(p,.42,.60)
  opacity(c,shape,()=>{
    path(c,[[l,m],[r,m]],C.grey,2)
    label(c,'M',54,477,43,C.gold,'left','display')
    path(c,[[l,m],[x,m-127],[r,m]],C.gold,5.5)
    dot(c,x,m-127,9,C.gold)
    label(c,'M = '+value(M)+' N·m',right,525,40,C.gold,'left','mono')
    label(c,v.position.toFixed(2)+' m',x,594,32,C.ink,'center','mono')
  })
  opacity(c,smooth(p,.70,.82),()=>{
    label(c,'+',278,439,45,C.gold,'center','mono')
    label(c,'−',603,439,45,C.gold,'center','mono')
  })
}

/** Illustrative symmetric line load after integrating pressure across the
 * track width. Over normalized distance u the density is 6u(1-u) and its
 * cumulative fraction is 3u² - 2u³. The resultant stays at the wheel. */
export const contactPatch:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Illustrative contact   /   width enlarged','Replace the point load with a patch')
  const A=143,w=377,y=447
  const {left,right}=beamCut(v.load,v.position,v.position)
  const h=(u:number)=>4*u*(1-u)
  const load=(u:number):Point=>[A+w*u,y-181*h(u)]
  const t=smooth(p,.47,.78)
  label(c,'Load per unit length',73,205,35,C.ink,'left','display')
  const band=Array.from({length:75},(_,i)=>load(i/74))
  const area=Array.from({length:75},(_,i)=>load(t*i/74))
  shape(c,band,'#f2e5d1')
  if(t>0)shape(c,[[A,y],...area,[A+w*t,y]],'#edb99c')
  path(c,band,C.warm,4.5)
  for(let i=1;i<12;i++){
    const [x,z]=load(i/12)
    arrow(c,[x,z+5],[x,y-6],C.warm,'load',3.2,14)
  }
  trackStock(c,68,595,y+15)
  arrow(c,[A,508],[A+w,508],C.ink,'dimension',2.6,16)
  label(c,'Contact width',A+w/2,553,31,C.ink,'center')
  const Y=(n:number)=>313-n*2.2
  const X=(u:number)=>775+363*u
  label(c,'Shear  /  N',717,205,35,C.ink,'left','display')
  path(c,[[696,Y(0)],[1209,Y(0)]],C.rule,2)
  for(const u of [0,1])path(c,[[X(u),252],[X(u),530]],C.grey,1.6,[6,7])
  const before=Y(left),after=Y(-right)
  path(c,[[697,before],[X(.5),before],[X(.5),after],[1210,after]],C.grey,3,[8,8])
  label(c,'+'+value(left),699,before-37,30,C.violet,'left','mono')
  label(c,value(-right),1212,after-36,30,C.violet,'right','mono')
  if(t>0){
    const points=Array.from({length:82},(_,i):Point=>{
      const u=t*i/81
      return [X(u),Y(left-v.load*u*u*(3-2*u))]
    })
    path(c,[[697,before],...points],C.violet,5)
    opacity(c,smooth(p,.74,.81),()=>path(c,[[X(1),after],[1210,after]],C.violet,5))
    dot(c,...points.at(-1)!,8,C.violet)
  }
  opacity(c,smooth(p,.70,.85),()=>{
    label(c,'Total load   '+value(v.load)+' N',699,575,35,C.warm,'left','mono')
  })
}
