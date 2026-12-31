import { brakeWork, stopPulse } from '../../src/rigs/forces'
import { digits } from '../../src/rigs/format'
import type { Illustration } from '../storyboard'
import { arrow, colors as C, field, header, label, mix, opacity, path, phase, shape, smooth, value, type Pen, type Point } from './pen'
import { hatch, indexTab, rule, screw, span, stud, tape, upright } from './mechanical-etch'

const rose='#F8E3DB',sage='#DAE9E3'
function strip(c:Pen,x:number,X:number,y:number){
  hatch(c,[[x,y],[X,y],[X,y+37],[x,y+37]],C.ink,7,1.1,'#E6E3DA')
  rule(c,x,X,y+6,C.ink,3)
}
function jaw(c:Pen,x:number,y:number){
  hatch(c,[[x-88,y-19],[x+88,y-19],[x+88,y],[x-88,y]],C.ink,6,-1.1,C.action)
  hatch(c,[[x-64,y-19],[x+64,y-19],[x+64,y-61],[x-64,y-61]],C.ink,8,1.2)
  shape(c,[[x-112,y-61],[x+112,y-61],[x+112,y-122],[x-112,y-122]],C.paper,C.ink,3)
  for(const k of [-73,73])screw(c,x+k,y-91,13)
  indexTab(c,x,y-65)
}
export const workCuts:Record<string,Illustration>={
  work(c,p,_rig,v){
    field(c)
    header(c,'Energy transfer','The force points against the motion')
    const start=273,end=1006,y=356
    const q=brakeWork(v.mass,v.speed,v.stroke,.6*phase(p,.01,.92))
    const x=mix(start,end,q.x/v.stroke)
    strip(c,84,1188,y)
    for(let i=0;i<=8;i++){
      const u=mix(start,end,i/8)
      upright(c,u,y+37,y+55,C.ink,i%4?1.5:3)
    }
    jaw(c,x,y)
    arrow(c,[x-85,y-10],[x-210,y-10],C.warm,'load',5.5,22)
    arrow(c,[x,y-158],[x+166*(-q.power/q.peak),y-158],C.gold,'motion',4.6,18)
    rule(c,start,x,y+38,C.warm,6)
    span(c,start,end,439)
    label(c,digits(v.stroke,2)+' m',640,478,29,C.ink,'center','mono')
    const work=-q.work
    for(const [a,title,k,col] of [[270,'Work on sled',-work,C.warm],[989,'Into brake',work,C.teal]] as const){
      label(c,title,a,518,36,C.ink,'center','display')
      label(c,(k>0?'+':'')+digits(k,2)+' J',a,575,45,col,'center','mono')
    }
  },
  spacing(c,p,_rig,v){
    field(c)
    header(c,'Time marks every 0.10 s','Less travel in the same time')
    const L=158,R=1122,B=339
    const u=phase(p,.03,.84),q=brakeWork(v.mass,v.speed,v.stroke,u)
    const X=(x:number)=>mix(L,R,x/v.stroke)
    const x=X(q.x)
    strip(c,52,1228,B)
    tape(c,L,R,455,8,i=>digits(v.stroke*i/8,1))
    for(let i=0;i<=8;i++){
      const a=brakeWork(v.mass,v.speed,v.stroke,i/8)
      const m=X(a.x)
      if(u>=i/8){
        path(c,[[m,B+38],[m,449]],C.grey,1.7,[7,5])
        stud(c,m,B+56,C.warm,5)
      }
    }
    path(c,[[x,B],[x,447]],C.warm,2.6)
    indexTab(c,x,455)
    jaw(c,x,B)
    label(c,digits(u*q.duration,3)+' s',x,183,30,C.warm,'center','mono')
    label(c,'Meters along the strip',640,594,26,C.grey,'center','mono')
  },
  remaining(c,p,_rig,v){
    field(c)
    header(c,'Halfway through the stop','Kinetic energy follows speed squared')
    const u=.5*smooth(p,.04,.54),q=brakeWork(v.mass,v.speed,v.stroke,u)
    const ratio=Math.sqrt(q.kinetic/q.E0)
    const x=173,y=540,S=322
    hatch(c,[[x,y],[x,y-S],[x+S,y-S],[x+S,y]],C.warm,11,-1.05,rose)
    const side=S*ratio
    hatch(c,[[x,y],[x,y-side],[x+side,y-side],[x+side,y]],C.teal,10,1.08,sage)
    path(c,[[x,y-S/2],[x+S,y-S/2]],C.ink,2,[8,7])
    path(c,[[x+S/2,y],[x+S/2,y-S]],C.ink,2,[8,7])
    span(c,x,x+side,y+31,C.teal)
    label(c,digits(v.speed*ratio,2)+' m/s',x+side/2,y+65,27,C.teal,'center','mono')
    label(c,'At entry',891,211,37,C.ink,'center','display')
    label(c,value(q.E0)+' J',891,270,50,C.ink,'center','mono')
    for(const [text,amount,k,col] of [['Still moving',q.kinetic,0,C.teal],['In the brake',-q.work,1,C.warm]] as const){
      const h=361+k*143
      label(c,text,891,h,37,C.ink,'center','display')
      label(c,digits(amount,2)+' J',891,h+60,49,col,'center','mono')
    }
  },
  repeat(c,p,_rig,v){
    field(c)
    header(c,'Repeated stops','A short peak in a long cycle')
    const q=brakeWork(v.mass,v.speed,v.stroke,0)
    const period=12,base=455,X=(s:number)=>110+1025*s/period
    const Y=(power:number)=>base-238*power/q.peak
    const t=period*phase(p,.03,.84)
    hatch(c,[[X(0),base],[X(0),Y(q.peak)],[X(q.duration),base]],C.warm,6,1.29,rose)
    rule(c,X(0),X(period),base)
    const mean=q.E0/period
    for(let n=0;n<=12;n++){
      upright(c,X(n),base,n%3?base+10:base+15)
      if(n%3===0)label(c,n+' s',X(n),base+43,29,C.grey,'center','mono')
    }
    path(c,[[X(0),Y(q.peak)],[X(q.duration),base],[X(period),base]],C.ink,2.6)
    rule(c,X(0),X(t),Y(mean),C.teal,4)
    stud(c,X(t),Y(mean),C.teal)
    label(c,'Peak',282,213,35,C.ink,'left','display')
    label(c,value(q.peak)+' W',282,274,42,C.warm,'left','mono')
    path(c,[[X(0),Y(q.peak)],[182,Y(q.peak)],[254,263]],C.warm,1.8)
    opacity(c,smooth(p,.29,.58),()=>{
      label(c,'Cycle average',850,245,40,C.ink,'center','display')
      label(c,value(q.E0)+' J ÷ 12 s = '+value(mean)+' W',850,315,41,C.teal,'center','mono')
    })
    span(c,X(0),X(period),546,C.ink)
    label(c,'One braking cycle',628,593,29,C.ink,'center','mono')
  }
}

function forceAxis(c:Pen,left:number,right:number,zero:number,v:number,duration:number){
  const y=zero+v*100
  upright(c,left,zero-7,zero+134*v)
  rule(c,left,right,zero,C.ink,3.2)
  for(const force of [0,-60,-100,-120]){
    label(c,value(force),left-17,zero-force*v,27,C.grey,'right','mono')
  }
  path(c,[[left,y],[right,y]],C.ink,2,[10,8])
  label(c,'N',left-91,zero-34,27,C.grey,'right','mono')
  for(const i of [0,1,2]){
    const x=mix(left,right,i/2)
    upright(c,x,zero-9,zero)
    label(c,digits(duration*i/2,2)+' s',x,zero-42,27,C.grey,'center','mono')
  }
}

export const pulseCuts:Record<string,Illustration>={
  momentum(c,p,_rig,v){
    field(c)
    header(c,'Momentum and impulse','Take away the incoming momentum')
    const initial=v.mass*v.speed
    const u=smooth(p,.21,.86),q=stopPulse(v,u)
    const X=(a:number)=>178+871*a/initial
    const center=X(initial+q.J)
    label(c,'Incoming',178,216,34,C.ink,'left','display')
    label(c,'+'+value(initial)+' kg·m/s',1049,216,35,C.ink,'right','mono')
    arrow(c,[X(0),274],[X(initial),274],C.gold,'motion',5,22)
    path(c,[[X(0),373],[X(0),518]],C.grey,1.5,[7,7])
    arrow(c,[X(initial),383],[center,383],C.warm,'load',6,24)
    stud(c,X(initial),383,C.warm,7)
    label(c,'Impulse',178,342,32,C.ink,'left','display')
    label(c,digits(q.J,2)+' N·s',1049,342,35,C.warm,'right','mono')
    path(c,[[center,389],[center,512]],C.grey,1.5,[6,6])
    arrow(c,[X(0),508],[center,508],C.teal,'reaction',5,22)
    stud(c,center,508,C.teal)
    label(c,'Remaining',178,575,34,C.ink,'left','display')
    label(c,digits(v.mass*q.velocity,2)+' kg·m/s',1049,575,35,C.teal,'right','mono')
  },
  peak(c,p,_rig,v){
    field(c)
    header(c,'Same impulse and duration','Double the height to recover the area')
    const x=145,X=765,y=232,U=2.33
    const q=stopPulse(v)
    const height=mix(q.mean,q.peak,smooth(p,.36,.79))
    const depth=y+height*U
    const path0:Point[]=[[x,y],[X,y],[X,y+q.mean*U],[x,y+q.mean*U],[x,y]]
    shape(c,path0,'#EEEAE1')
    hatch(c,[[x,y],[X,y],[(x+X)/2,depth]],C.warm,10,-1,rose)
    path(c,path0,C.grey,2,[8,8])
    forceAxis(c,x,X,y,U,v.duration)
    stud(c,(x+X)/2,depth,C.warm)
    label(c,'Peak magnitude',1027,234,41,C.ink,'center','display')
    label(c,digits(height,2)+' N',1027,308,50,C.warm,'center','mono')
    label(c,'Impulse',1027,403,41,C.ink,'center','display')
    label(c,digits(-height*v.duration/2,2)+' N·s',1027,486,44,C.ink,'center','mono')
    label(c,'Force limit    −100 N',450,592,27,C.grey,'center','mono')
  },
  sine(c,p,_rig,v){
    field(c)
    header(c,'A half-sine stop','A rounded peak below the limit')
    const x=145,X=765,y=233,U=2.44
    const q=stopPulse(v),portion=smooth(p,.04,.69)
    const point=(u:number):Point=>[mix(x,X,u),y-stopPulse(v,u).force*U]
    const sweep=Array.from({length:101},(_,i)=>point(i*portion/100))
    if(portion)hatch(c,[[x,y],...sweep,[mix(x,X,portion),y]],C.teal,11,-1.07,sage)
    path(c,Array.from({length:101},(_,i)=>point(i/100)),C.teal,3)
    forceAxis(c,x,X,y,U,v.duration)
    path(c,[[x,y+q.mean*U],[X,y+q.mean*U]],C.grey,2,[5,5])
    stud(c,...point(portion),C.teal)
    label(c,'Mean magnitude',1027,219,38,C.ink,'center','display')
    label(c,value(q.mean)+' N',1027,291,46,C.ink,'center','mono')
    label(c,'Peak magnitude',1027,384,38,C.ink,'center','display')
    label(c,'π/2 × '+value(q.mean)+' N',1027,448,39,C.teal,'center','mono')
    opacity(c,smooth(p,.53,.76),()=>{
      label(c,'= '+digits(q.peak,2)+' N',1027,522,46,C.teal,'center','mono')
      label(c,'Force limit    −100 N',445,581,31,C.ink,'center','mono')
    })
  }
}
