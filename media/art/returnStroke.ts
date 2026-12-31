import type { Illustration } from '../storyboard'
import {
  arrow,box,colors as C,dot,field,header,label,mix,opacity,path,shape,smooth,
  ticks,withState,type Pen,type Point
} from './pen'
import { result } from './general'

function carriage(c:Pen,x:number,y:number,direction:number){
  withState(c,()=>{
    c.translate(x,y)
    box(c,-61,-39,122,35,'#efe9dc',5)
    path(c,[[-61,-46],[-61,-4],[61,-4],[61,-46]],C.ink,4)
    path(c,[[-53,-46],[-53,-13],[53,-13],[53,-46]],C.ink,2)
    for(let u=-48;u<48;u+=9)path(c,[[u,-4],[u+7,-13]],C.ink,1)
    for(const a of [-42,42]){
      dot(c,a,6,12);dot(c,a,6,9,C.paper);dot(c,a,6,4)
    }
    shape(c,[[-12,0],[12,0],[0,19]],C.action,C.ink,2)
    arrow(c,[0,-35],[90*direction,-35],direction>0?C.teal:C.warm,'load',4,16)
  })
}

const twoPasses:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Two passes through one mark','Which counter remembers the detour?')
  const x=(n:number)=>108+212*n,y1=322,y2=544
  path(c,[[x(2),172],[x(2),638]],C.warm,2,[5,8])
  const track=(y:number,t:number,caption:string,dir:number)=>{
    path(c,[[x(0),y],[x(3),y]],C.ink,3)
    ticks(c,x(0),y,636,30,C.ink)
    for(let i=0;i<=3;i++)label(c,i+' m',x(i),y+53,28,C.ink,'center','mono')
    label(c,caption,105,y-103,33,C.ink,'left','display')
    const position=result(r,v,'x',t).value,d=result(r,v,'distance',t).value
    carriage(c,x(position),y-19,dir)
    label(c,'Position',864,y-84,27,C.grey)
    label(c,position.toFixed(2)+' m',1220,y-84,35,C.ink,'right','mono')
    label(c,'Travel',864,y-15,27,C.grey)
    label(c,d.toFixed(2)+' m',1220,y-15,35,C.violet,'right','mono')
    path(c,[[862,y+34],[1222,y+34]],C.rule,2)
  }
  track(y1,.4,'At 2 s',1)
  const t=mix(.6,1,smooth(p,.06,.52))
  track(y2,t,'At '+(t*v.seconds).toFixed(1)+' s',-1)
}
const signedAreas:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Velocity   /   m/s','A return leg subtracts area')
  const x=(t:number)=>134+201*t,y=(u:number)=>438-191*u
  const t=v.seconds*smooth(p,.01,.84),a=Math.min(t,v.reverse),b=Math.max(t,v.reverse)
  const forward=result(r,v,'velocity',.1).value,back=result(r,v,'velocity').value
  box(c,x(0),y(forward),x(a)-x(0),y(0)-y(forward),'#cae3d9')
  box(c,x(v.reverse),y(0),x(b)-x(v.reverse),y(back)-y(0),'#f6d2be')
  path(c,[[x(0),188],[x(0),586]],C.ink,3)
  arrow(c,[x(0),y(0)],[1203,y(0)],C.ink,'load',3,14)
  for(let i=0;i<=v.seconds;i++){
    path(c,[[x(i),y(0)-6],[x(i),y(0)+6]],C.ink,2)
    label(c,i+'',x(i),602,28,C.ink,'center','mono')
  }
  for(const [u,txt] of [[1,'+1'],[0,'0'],[-.5,'−0.5']] as const){
    path(c,[[x(0)-8,y(u)],[x(0)+8,y(u)]],C.ink,2)
    label(c,txt,101,y(u),27,C.ink,'right','mono')
  }
  label(c,'Time  /  s',635,664,29,C.grey,'center','mono')
  path(c,[[x(0),y(forward)],[x(a),y(forward)]],C.teal,6)
  opacity(c,smooth(a,1.7,2.95),()=>label(c,'+3 m',x(1.5),y(.5),50,C.teal,'center','mono'))
  if(t>=v.reverse){
    path(c,[[x(3),y(forward)],[x(3),y(back)]],C.grey,2,[7,7])
    dot(c,x(3),y(forward),8,C.teal);dot(c,x(3),y(forward),5,C.paper)
    path(c,[[x(3),y(back)],[x(b),y(back)]],C.warm,6)
    dot(c,x(3),y(back),8,C.warm)
    opacity(c,smooth(b,3.9,4.98),()=>label(c,'−1 m',x(4),y(-.25),38,C.warm,'center','mono'))
  }
}

const twoAverages:Illustration=(c,p)=>{
  field(c);header(c,'Five seconds   /   two questions','Where did it end? How far did it go?')
  const left=111,unit=147
  function entry(y:number,retrace:boolean,q:number){
    const a=left+unit*3,b=a+unit*(retrace?-1:1)
    label(c,retrace?'Displacement':'Distance',left,y-71,36,C.ink,'left','display')
    arrow(c,[left,y],[a,y],C.teal,'load',7,22)
    dot(c,left,y,7)
    label(c,'3 m',(left+a)/2,y+40,31,C.teal,'center','mono')
    const h=y+(retrace?57:0)
    if(retrace)path(c,[[a,y+5],[a,h]],C.steel,2,[6,5])
    arrow(c,[a,h],[mix(a,b,q),h],C.warm,'load',7,22)
    opacity(c,q,()=>label(c,retrace?'−1 m':'+1 m',(a+b)/2,h+39,29,C.warm,'center','mono'))
    opacity(c,smooth(q,.7,1),()=>label(c,retrace?'3 − 1 = 2 m':'3 + 1 = 4 m',824,y,42,C.ink,'left','mono'))
  }
  entry(267,true,smooth(p,.04,.42))
  opacity(c,smooth(p,.37,.51),()=>entry(548,false,smooth(p,.49,.84)))
}
const meanRates:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Both legs   /   full five seconds','Divide by the time for the whole trip')
  for (const side of [0,1]){
    const a=side?730:128,cx=a+166,tone=side?C.violet:C.teal
    const name=side?'Average speed':'Average velocity',offset=side ? .34 : 0
    const num=result(r,v,side?'distance':'x').value,rate=result(r,v,side?'avgS':'avgV').value
    label(c,name,cx,234,44,tone,'center','display')
    label(c,(side?'':'+')+num+' m',cx,340,52,C.ink,'center','mono')
    path(c,[[cx-98,393],[cx+98,393]],C.ink,3)
    label(c,v.seconds+' s',cx,447,52,C.ink,'center','mono')
    opacity(c,smooth(p,.12+offset,.27+offset),()=>{
      label(c,(side?'':'+')+rate.toFixed(2)+' m/s',cx,578,52,tone,'center','mono')
    })
  }
  path(c,[[621,204],[621,623]],C.rule,2)
}

const reversal:Illustration=(c,p,r,v)=>{
  field(c);header(c,'One tray   /   same change in velocity','A motor takes time to reverse')
  const a=166,b=703,upper=249,zero=420,lower=591
  const v1=result(r,v,'velocity',.1).value,v2=result(r,v,'velocity',.9).value
  const x0=435
  path(c,[[a,186],[a,647]],C.ink,3)
  arrow(c,[a,zero],[738,zero],C.ink,'load',3,16)
  label(c,'+1 m/s',142,upper,28,C.teal,'right','mono')
  label(c,'−1 m/s',142,lower,28,C.warm,'right','mono')
  path(c,[[a,upper],[x0,upper],[x0,lower],[b,lower]],C.steel,4,[7,10])
  const q=smooth(p,.06,.27),w=145-94*smooth(p,.66,.9)
  const transition:Point[]=[[a,upper],[x0-w,upper],[x0+w,lower],[b,lower]]
  opacity(c,q,()=>{
    path(c,transition,C.ink,6)
    path(c,[[x0-w,upper],[x0-w,196]],C.steel,2,[5,8])
    path(c,[[x0+w,lower],[x0+w,196]],C.steel,2,[5,8])
    arrow(c,[x0-w,201],[x0+w,201],C.violet,'dimension',3,15)
    label(c,'Δt',x0,168,37,C.violet,'center','italic')
  })
  label(c,'Time',726,380,28,C.grey,'right')
  label(c,'Velocity change',827,239,35,C.ink,'left','display')
  label(c,'Δv = '+String(v2-v1).replace('-','−')+' m/s',827,305,40,C.ink,'left','mono')
  path(c,[[827,358],[1206,358]],C.rule,2)
  opacity(c,smooth(p,.43,.57),()=>{
    label(c,'Mean net force',827,422,35,C.ink,'left','display')
    label(c,'m Δv',993,506,43,C.ink,'center','mono')
    path(c,[[897,546],[1089,546]],C.ink,3)
    label(c,'Δt',993,591,43,C.violet,'center','mono')
  })
}
export const returnStroke={twoPasses,signedAreas,twoAverages,meanRates,reversal}
