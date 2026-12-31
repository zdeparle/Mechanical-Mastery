import type { Illustration } from '../storyboard'
import {
  arrow,box,colors as C,dot,field,header,label,opacity,path,shape,smooth,
  withState,type Pen,type Point
} from './pen'
import { result } from './general'

function parcel(c:Pen,x:number,y:number,w=48) {
  withState(c,()=>{
    c.translate(x,y)
    const u=w/2
    shape(c,[[-u,-u],[u,-u],[u,u],[-u,u]],'#e2cba3',C.ink,3)
    box(c,-w*.105,-u+1,w*.21,w-2,'#faf2dc')
    path(c,[[0,-u],[0,u]],C.ink,1.4)
    path(c,[[u*.4,-u],[u,-u],[u,-u*.4]],C.ink,2)
    for(let i=0;i<5;i++)path(c,[[-u+5+1.8*i,5],[-u+5+1.8*i,u-5]],C.ink,i%2?1:1.6)
  })
}

const components:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Velocity   /   plan view','One velocity, two readings')
  const x=108,y=534,s=526,dx=s*result(r,v,'vx').value,dy=s*result(r,v,'vy').value
  path(c,[[x,182],[x,y],[806,y]],C.steel,2)
  label(c,'East',778,y+44,28,C.grey,'center')
  label(c,'N',69,198,29,C.grey,'center','mono')
  const tip:Point=[x+dx,y-dy]
  arrow(c,[x,y],tip,C.ink,'load',6,24)
  withState(c,()=>{
    c.translate(x+dx*.49,y-dy*.49);c.rotate(-Math.atan2(dy,dx))
    label(c,'1.20 m/s',0,-38,36,C.ink,'center','mono')
  })
  const projection=smooth(p,.03,.28)
  if(projection)path(c,[tip,[tip[0],tip[1]+dy*projection]],C.grey,3,[8,9])
  opacity(c,smooth(p,.23,.33),()=>{
    path(c,[[tip[0]-30,y],[tip[0]-30,y-30],[tip[0],y-30]],C.grey,2)
    arrow(c,[x,y],[tip[0],y],C.warm,'load',6,22)
    label(c,'Eastward',x+dx/2,y+54,34,C.warm,'center','display')
  })
  opacity(c,smooth(p,.34,.47),()=>{
    arrow(c,[tip[0],y],tip,C.teal,'load',6,22)
    label(c,'Northward',tip[0]+25,y-dy/2,32,C.teal,'left','display')
  })
  dot(c,x,y,7)
  opacity(c,smooth(p,.49,.68),()=>{
    path(c,Array.from({length:33},(_,i)=>[x+122*Math.cos(i*Math.PI/192),y-122*Math.sin(i*Math.PI/192)]),C.ink,3)
    label(c,'30°',x+153,y-47,30,C.ink,'left','mono')
    label(c,'At the tail',915,230,38,C.ink,'left','display')
    path(c,[[915,268],[1212,268]],C.rule,2)
    label(c,'Which side is',915,327,35)
    label(c,'next to 30°?',915,375,35)
  })
}
const resolution:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Components   /   meters per second','Read the angle from east')
  const x=86,y=525,dx=500*result(r,v,'vx').value,dy=500*result(r,v,'vy').value
  arrow(c,[x,y],[x+dx,y-dy],C.ink,'load',5,20)
  arrow(c,[x,y],[x+dx,y],C.warm,'load',6,21)
  arrow(c,[x+dx,y],[x+dx,y-dy],C.teal,'load',6,21)
  label(c,'30°',x+162,y-44,31,C.ink,'center','mono')
  path(c,[[x+dx-26,y],[x+dx-26,y-26],[x+dx,y-26]],C.grey,2)
  withState(c,()=>{
    c.translate(x+dx*.49,y-dy*.49);c.rotate(-Math.PI/6)
    label(c,'1.20 m/s',0,-36,36,C.ink,'center','mono')
  })
  const row=(top:number,title:string,fn:string,tone:string,n:number,q:number)=>{
    label(c,title,770,top,36,tone,'left','display')
    label(c,'1.20 × '+fn+' 30°',770,top+61,38,C.ink,'left','mono')
    opacity(c,q,()=>label(c,(fn==='sin'?'= ':'≈ ')+n.toFixed(2)+' m/s',770,top+121,42,tone,'left','mono'))
  }
  const east=smooth(p,.25,.54)
  row(214,'Adjacent','cos',C.warm,dx/500,east)
  opacity(c,east,()=>label(c,'1.04 m/s',x+dx/2,y+57,35,C.warm,'center','mono'))
  opacity(c,smooth(p,.55,.69),()=>row(457,'Opposite','sin',C.teal,dy/500,smooth(p,.72,.89)))
}
const pathLength:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Two seconds of travel','Which path does the belt follow?')
  const speed=v.speed,run=speed*v.seconds,h=result(r,v,'x').value,n=result(r,v,'y').value
  const x=94,y=553,dx=h*281,dy=n*281
  const a:Point=[x,y],b:Point=[x+dx,y],d:Point=[x+dx,y-dy]
  path(c,[a,b,d],C.steel,3,[12,10])
  path(c,[a,d],C.ink,8)
  dot(c,...a,10);dot(c,...d,10)
  label(c,h.toFixed(2)+' m',x+dx/2,y+53,33,C.warm,'center','mono')
  label(c,n.toFixed(2)+' m',x+dx+20,y-dy*.51,31,C.teal,'left','mono')
  const q=smooth(p,.02,.34)
  parcel(c,x+q*dx,y-q*dy)
  label(c,'Along the belt',879,231,37,C.ink,'left','display')
  opacity(c,smooth(p,.12,.35),()=>{
    label(c,'√(x² + y²)',879,292,40,C.ink,'left','mono')
    label(c,'= '+run.toFixed(2)+' m',879,350,44,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.34,.52),()=>{
    path(c,[[880,400],[1215,400]],C.rule,2)
    label(c,'Around the corner',879,460,36,C.grey,'left','display',346)
    label(c,'x + y',879,518,40,C.grey,'left','mono')
    label(c,'≈ '+(h+n).toFixed(2)+' m',879,580,44,C.grey,'left','mono')
  })
  const e=smooth(p,.44,.79),t=smooth(p,.79,.96)
  if(e)arrow(c,a,[x+e*dx,y],C.warm,'motion',6,20)
  if(t)arrow(c,b,[x+dx,y-dy*t],C.teal,'motion',6,20)
  opacity(c,smooth(p,.42,.47)*(1-smooth(p,.94,.99)),()=>parcel(c,x+e*dx,y-dy*t,35))
}
const reflection:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Same east coordinate   /   two delivery lanes','What can the gate distinguish?')
  const center=410,x=192,n=result(r,v,'y').value,dx=157*result(r,v,'x').value,dy=n*157
  const gate=x+dx
  path(c,[[x,186],[x,644]],C.grey,2)
  path(c,[[80,center],[799,center]],C.steel,2)
  path(c,[[gate,169],[gate,648]],C.ink,3,[9,7])
  path(c,[[gate-33,175],[gate+33,175]],C.ink,7)
  path(c,[[gate-33,639],[gate+33,639]],C.ink,7)
  for(const sign of [1,-1]){
    const col=sign===1?C.teal:C.violet
    const q=sign===1?1:smooth(p,.04,.36)
    const end:Point=[x+q*dx,center-sign*q*dy]
    path(c,[[x,center],end],col,5)
    parcel(c,...end)
  }
  dot(c,x,center,8)
  label(c,'East gate',gate+45,center-25,27,C.ink)
  label(c,'East reading',895,203,36,C.ink,'left','display')
  label(c,'+2.08 m',895,264,48,C.ink,'left','mono')
  path(c,[[895,332],[1209,332]],C.rule)
  label(c,'North reading',895,397,36,C.ink,'left','display')
  opacity(c,smooth(p,.59,.73),()=>{
    label(c,'+'+n.toFixed(2)+' m',895,465,46,C.teal,'left','mono')
    label(c,'−'+n.toFixed(2)+' m',895,558,46,C.violet,'left','mono')
    for (const sign of [1,-1])arrow(c,[gate-50,center],[gate-50,center-sign*dy],sign===1?C.teal:C.violet,'load',4,17)
  })
}
export const sorter={components,resolution,pathLength,reflection}
