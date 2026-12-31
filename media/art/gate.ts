import type { Illustration } from '../storyboard'
import {
  arrow,box,colors as C,dot,field,header,label,mix,opacity,path,shape,smooth,
  type Pen,type Point
} from './pen'
import { result } from './general'

function carton(c:Pen,x:number,y:number){
  shape(c,[[x-28,y-48],[x+28,y-48],[x+28,y],[x-28,y]],'#dfc7a1',C.ink,3)
  box(c,x-6,y-47,12,46,'#f7f0da')
  path(c,[[x-28,y-41],[x+28,y-41]],C.ink,1.5)
  for(let i=0;i<4;i++)path(c,[[x+10+4*i,y-15],[x+10+4*i,y-5]],C.ink,i%2?1:2)
}

const fallingSpeed:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Downward speed   /   m/s','What does the shaded area measure?')
  const end=result(r,v,'fall').value,impact=result(r,v,'speed').value
  const w=574,h=306,x=165,y=532
  const q=smooth(p,0,.41)
  path(c,[[x,y-h],[x+w,y-h],[x+w,y]],C.steel,2,[7,7])
  shape(c,[[x,y],[x+w*q,y],[x+w*q,y-h*q]],'#cedfd4')
  path(c,[[x,178],[x,y],[818,y]],C.ink,3)
  path(c,[[x,y],[x+w*q,y-h*q]],C.teal,6)
  dot(c,x+w*q,y-h*q,9,C.teal)
  label(c,'0',x-27,y+30,30,C.grey,'right','mono')
  label(c,impact.toFixed(3),x-24,y-h,31,C.teal,'right','mono')
  label(c,end.toFixed(2),x+w,y+43,31,C.ink,'center','mono')
  label(c,'Time since release   /   s',x+w/2,y+109,29,C.grey,'center','mono')
  opacity(c,smooth(p,.1,.27),()=>{
    path(c,[[x,y-h/2],[x+w,y-h/2]],C.warm,3,[10,7])
    label(c,'Mean',x-21,y-h/2,29,C.warm,'right')
    label(c,'Mean speed',889,225,37,C.warm,'left','display')
    label(c,'½ g t',889,284,44,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.3,.48),()=>{
    path(c,[[890,351],[1190,351]],C.rule,2)
    label(c,'Drop',889,425,37,C.teal,'left','display')
    label(c,'½ g t × t',889,484,42,C.ink,'left','mono')
    label(c,'= ½ g t²',889,547,42,C.ink,'left','mono')
  })
}
const flightTime:Illustration=(c,p,r,v)=>{
  field(c);header(c,'A drop from rest','How much of a head start?')
  const fall=result(r,v,'fall').value
  const y=226,h=342,x=207
  const t=smooth(p,.51,.925)*fall
  const instant=(v.release+t)/(v.release+fall)
  const gap=result(r,v,'gap',instant).value
  path(c,[[95,y],[475,y]],C.steel,2,[7,7])
  path(c,[[95,y+h],[486,y+h]],C.ink,4)
  for(let i=0;i<=19;i++)path(c,[[95+i*20,y+h+18],[108+i*20,y+h]],C.ink,1.4)
  path(c,[[x,y],[x,y+h]],C.grey,2,[6,8])
  for(let i=0;i<=5;i++){
    const yy=y+h*(i/5)**2
    path(c,[[x-65,yy],[x-43,yy]],C.grey,2)
    if(i*fall/5<=t)dot(c,x-54,yy,4.5,C.teal)
  }
  carton(c,x,y+h*(1-gap/v.height))
  arrow(c,[335,y],[335,y+h],C.teal,'dimension',3,17)
  label(c,v.height.toFixed(5)+' m',364,y+h/2,34,C.teal,'left','mono')
  label(c,t.toFixed(2)+' s',x,y+h+72,31,C.ink,'center','mono')
  label(c,'t²',727,298,48,C.ink,'left','mono');label(c,'=',809,298,46,C.ink,'center','mono')
  label(c,'2 × 1.22625 m',1032,245,36,C.ink,'center','mono')
  path(c,[[864,298],[1200,298]],C.ink,3)
  label(c,'9.81 m/s²',1032,351,36,C.ink,'center','mono')
  opacity(c,smooth(p,.26,.44),()=>label(c,'= 0.25 s²',794,456,42,C.ink,'left','mono'))
  opacity(c,smooth(p,.65,.86),()=>label(c,'t = 0.50 s',721,577,49,C.teal,'left','mono'))
}

const readings:Illustration=(c,p,r,v)=>{
  field(c);header(c,'At contact   /   one tray','What did the counter add?')
  const forward=v.out*v.reverse
  const x=result(r,v,'x').value
  const home=91,u=321,turn=home+forward*u,center=home+x*u
  const t=smooth(p,.1,.56)
  const back=(forward-x)*t
  const act=turn-back*u
  const scale=(y:number,title:string,reading:number,tone:string)=>{
    label(c,title,home,y-62,34,C.ink,'left','display')
    label(c,reading.toFixed(2)+' m',1192,y-62,43,tone,'right','mono')
    path(c,[[home,y],[1194,y]],C.ink,3)
    for(let k=0;k<=13;k++){
      const z=home+u*k/4
      path(c,[[z,y],[z,y+(k%4?10:20)]],C.ink,2)
      if(k%4===0)label(c,String(k/4),z,y+49,27,C.grey,'center','mono')
    }
  }
  scale(299,'Path counter',forward+back,C.warm)
  scale(555,'Position',forward-back,C.teal)
  for(const [y,end,tone] of [[299,turn+back*u,C.warm],[555,act,C.teal]] as const){
    path(c,[[home,y-15],[turn,y-15]],C.ink,5)
    arrow(c,[turn,y-15],[end,y-15],tone,'load',7,19)
    dot(c,end,y-15,7,tone)
  }
  path(c,[[center,419],[center,633]],C.teal,2,[7,6])
  label(c,'Chute',center,391,30,C.teal,'center','display')
}
const crossings:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Position near the turn   /   m','One chute, two crossing times')
  const x=(t:number)=>136+666*(t-2.25),y=(z:number)=>544-(z-2.4)*523
  const turn=v.reverse,peak=turn*v.out,goal=result(r,v,'x').value
  const first=goal/v.out,second=turn+(peak-goal)/v.back
  const point=(t:number):Point=>[x(t),y(t<turn?t*v.out:peak-(t-turn)*v.back)]
  const limit=mix(2.4,3.83,smooth(p,.02,.78))
  path(c,[[x(2.25),175],[x(2.25),544],[x(3.84),544]],C.ink,3)
  for(const a of [2.4,goal,peak]){
    path(c,[[x(2.25)-9,y(a)],[x(2.25),y(a)]],C.ink,3)
    label(c,a.toFixed(2),x(2.25)-26,y(a),28,C.ink,'right','mono')
  }
  const route:Point[]=[point(2.4)]
  if(limit>turn)route.push(point(turn))
  route.push(point(limit))
  path(c,route,C.ink,5)
  dot(c,...point(limit),9)
  path(c,[[x(2.25),y(goal)],[x(3.84),y(goal)]],C.warm,3,[12,8])
  label(c,'Chute',x(2.25)+31,y(goal)-37,30,C.warm,'left','display')
  for(const [i,t] of [first,second].entries())opacity(c,smooth(limit,t-.03,t+.05),()=>{
    const tone=i?C.teal:C.violet
    path(c,[point(t),[x(t),544]],tone,3,[8,7])
    dot(c,...point(t),11,tone)
    label(c,t.toFixed(2)+' s',x(t),594,33,tone,'center','mono')
    label(c,i?'Returning':'Outbound',x(t),647,29,tone,'center','display')
  })
  dot(c,...point(turn),6)
  label(c,'3.00 s',x(turn),193,27,C.ink,'center','mono')
}
const launch:Illustration=(c,p,r,v)=>{
  field(c);header(c,'Horizontal motion   /   no air resistance','What if the gate moves?')
  const time=result(r,v,'fall').value
  const q=smooth(p,.16,.89)
  const scale=260
  path(c,[[632,182],[632,641]],C.rule,2)
  for(const speed of [0,2]){
    const x=speed?769:305,y=270
    const X=(t:number)=>x+t*scale*speed
    const Y=(t:number)=>y+.5*9.81*scale*t*t
    const point=(t:number):Point=>[X(t),Y(t)]
    const shade=speed?C.teal:C.ink
    const start:Point=[x,y]
    label(c,speed?'Moving at 2 m/s':'Fixed gate',x,205,32,shade,speed?'left':'center','display')
    if(speed)arrow(c,start,[x+128,y],shade,'load',4,17)
    path(c,[[x-119,Y(time)],[X(time)+119,Y(time)]],C.ink,4)
    path(c,Array.from({length:48},(_,i)=>point(time*i/47)),C.steel,2,[6,7])
    for(let i=0;i<=5;i++){
      if(i/5<=q)dot(c,...point(time*i/5),5,shade)
    }
    carton(c,...point(q*time))
    label(c,speed?'1.00 m sideways':'No drift',(x+X(time))/2,651,30,shade,'center','mono')
  }
}
export const gate={fallingSpeed,flightTime,readings,crossings,launch}
