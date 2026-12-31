import { cameraPath } from '../../src/rigs/calculus'
import { digits } from '../../src/rigs/format'
import type { Illustration } from '../storyboard'
import {
  arrow, box, colors as C, dot, field, header, label, mix, opacity, path, phase, shape, smooth,
  value, type Pen, type Point
} from './pen'
import { at, circle, hatch, indexTab, rule, screw, span, stud, tape, upright } from './mechanical-etch'

function carriageStop(c:Pen,x:number,y:number){
  const L=x-86,R=x+86,T=y-97
  hatch(c,[[L+10,T],[R-10,T],[R,T+10],[R,y-32],[L,y-32],[L,T+10]],C.ink,9,1.38,'#E7E3D9',2.4)
  box(c,L+14,T+5,144,50,C.paper)
  for(const dx of [-58,58])screw(c,x+dx,T+29,11)
  indexTab(c,x,y)
  box(c,x-4,T+7,8,58,C.action)
  for(const dx of [-31,-21,-11,11,21,31])upright(c,x+dx,y-62,y-47,C.grey,1.6)
}

function rim(c:Pen,x:number,y:number,r:number,angle:number){
  at(c,x,y,angle,()=>{
    for(const [n,tone] of [[1,C.ink],[.96,C.paper],[.91,C.ink],[.89,C.paper],[.78,C.ink],[.75,C.paper]] as const)
      dot(c,0,0,n*r,tone)
    for(let k=0;k<36;k++)at(c,0,0,k*circle/36,()=>{
      upright(c,0,-r*.91,-r*.79,C.ink,1.5)
      if(k%6===0){
        dot(c,0,-r*.51,.14*r,C.ink)
        dot(c,.02*r,-r*.51,.106*r,'#D5D4CE')
      }
    })
    upright(c,0,0,-r*.95,C.action,r*.08)
    screw(c,0,0,.23*r)
  })
}

export const marks:Record<string,Illustration>={
  registration(c,p,_rig,v){
    field(c)
    header(c,'Track datum','Read both ends of the tape')
    const q=cameraPath(v),L=174,R=1106,y=351
    tape(c,L,R,y,8,i=>digits(v.origin+i*q.end.x/8,2))
    rule(c,L-107,R+107,y-73,C.ink,3)
    rule(c,L-107,R+107,y-57,C.ink,3)
    carriageStop(c,R,y)
    label(c,'Final frame',R,212,31,C.ink,'center','display')
    const travel=smooth(p,.14,.72),x=mix(R,L,travel)
    if(travel>.001){
      path(c,[[R,451],[R,495],[x,495],[x,451]],C.warm,2.7,[9,7])
      stud(c,x,495,C.warm,6)
    }
    opacity(c,smooth(p,.43,.69),()=>{
      carriageStop(c,L,y)
      label(c,'First frame',L,212,31,C.ink,'center','display')
      label(c,value(v.origin)+' m',L,555,51,C.warm,'center','mono')
    })
    label(c,value(v.origin+q.end.x)+' m',R,555,51,C.warm,'center','mono')
    opacity(c,smooth(p,.71,.94),()=>label(c,value(q.T)+' s apart',640,556,43,C.ink,'center','display'))
  },
  straightedge(c,p,_rig,v){
    field(c)
    header(c,'Position against time','One line joins the two frames')
    const q=cameraPath(v),W=688,H=299,L=137,B=526
    const X=(s:number)=>L+W*s/q.T,Y=(s:number)=>B-H*q.at(s).x/q.end.x
    const start:Point=[L,B],end:Point=[L+W,B-H]
    const angle=Math.atan2(-H,W),length=Math.hypot(W,H)
    const n=96
    const curve=Array.from({length:n+1},(_,i):Point=>[X(q.T*i/n),Y(q.T*i/n)])
    for(let i=0;i<=4;i++){
      const x=X(q.h*i)
      upright(c,x,B-H,B,C.rule,1.4)
      label(c,value(i*q.h)+' s',x,B+42,28,C.grey,'center','mono')
    }
    for(let i=0;i<3;i++){
      const y=B-i*H/2
      rule(c,L,L+W,y,C.rule,1.4)
      label(c,value(v.origin+i*q.end.x/2)+' m',L-19,y,28,C.grey,'right','mono')
    }
    path(c,[[L,B-H-31],start,[L+W+29,B]],C.ink,2.5)
    path(c,curve,C.ink,3.9)
    const draw=smooth(p,0,.36),lift=smooth(p,.31,.51)
    opacity(c,.93*(1-lift),()=>{
      at(c,L,B,angle,()=>{
        hatch(c,[[0,-5],[length+15,-5],[length+15,-57],[0,-57]],C.ink,13,1.23,'#E6E1D6',2)
        box(c,2,-46,length+11,39,C.paper)
        for(let i=0;i<=50;i++)upright(c,i*length/50,-5,i%5?-21:-37,C.ink,i%5?1.4:2.4)
      })
    })
    path(c,[start,[L+W*draw,B-H*draw]],C.warm,4.5)
    stud(c,...start)
    stud(c,...end)
    if(draw<1)stud(c,L+W*draw,B-H*draw,C.ink,7)
    opacity(c,smooth(p,.27,.44),()=>{
      rule(c,948,1170,330,C.ink,2.8)
      label(c,'Rise',1058,211,37,C.ink,'center','display')
      label(c,value(q.end.x)+' m',1058,272,45,C.warm,'center','mono')
      label(c,'Run',1058,375,37,C.ink,'center','display')
      label(c,value(q.T)+' s',1058,432,45,C.ink,'center','mono')
    })
    opacity(c,smooth(p,.4,.57),()=>{
      label(c,'Average',1058,510,37,C.ink,'center','display')
      label(c,digits(q.end.x/q.T,2)+' m/s',1058,570,40,C.warm,'center','mono')
    })
    const t=q.T*phase(p,.53,.94)
    if(p>.53){
      const u=X(t),w=Y(t),slope=-H/q.end.x*q.at(t).velocity*q.T/W
      at(c,u,w,Math.atan(slope),()=>rule(c,-62,62,0,C.teal,4))
      stud(c,u,w,C.teal)
    }
  },
  odometer(c,p,_rig,v){
    field(c)
    header(c,'A return trip','The wheel keeps turning')
    const q=cameraPath(v),peak=q.at(q.T/2),t=q.T*phase(p,.01,.91),z=q.at(t)
    const L=163,S=667/peak.x,R=106,y=321,x=L+S*z.x
    const [lo,hi]=[L-110,L+S*peak.x+112]
    hatch(c,[[lo,y+R],[hi,y+R],[hi,y+R+25],[lo,y+R+25]],C.ink,9,1.09)
    for(let i=0;i<11;i++)upright(c,L+S*peak.x*i/10,y+R+25,y+R+39,C.ink,2)
    upright(c,L,y-133,y+R+42,C.grey,1.4)
    path(c,[[L,y-130],[L+peak.x*S,y-130],[L+peak.x*S,y+R]],C.grey,1.8,[8,7])
    rim(c,x,y,R,z.x*S/R)
    if(z.velocity)arrow(c,[x-52*Math.sign(z.velocity),y-138],[x+52*Math.sign(z.velocity),y-138],C.gold,'motion',4,19)
    label(c,'0 m',L,506,30,C.ink,'center','mono')
    label(c,value(peak.x)+' m',L+S*peak.x,506,30,C.ink,'center','mono')
    const U=392
    const right=(z.distance+z.x)/2,left=(z.distance-z.x)/2
    rule(c,87,87+right*U/peak.x,575,C.warm,12)
    if(left)rule(c,87+U,87+U+left*U/peak.x,575,C.teal,12)
    label(c,'Position',1103,233,34,C.ink,'center','display')
    label(c,digits(z.x,2)+' m',1103,298,43,C.warm,'center','mono')
    label(c,'Distance',1103,449,34,C.ink,'center','display')
    label(c,digits(z.distance,2)+' m',1103,514,43,C.teal,'center','mono')
  }
}

function cameraTriangle(c:Pen,x:number,tip:number,t:number){
  const L=x-72,T=tip-91
  shape(c,[[L,T],[x-32,T],[x-18,T-14],[x+24,T-14],[x+37,T],[x+72,T],[x+72,T+55],[L,T+55]],C.paper,C.ink,2)
  box(c,L+10,T+11,16,30,C.ink,2)
  for(const r of [28,24,18,12,7])dot(c,x,T+25,r,[24,12].includes(r)?C.paper:C.ink)
  indexTab(c,x,tip)
  label(c,digits(t,2)+' s',x,T-48,30,C.ink,'center','mono')
}
export const shutterCuts:Record<string,Illustration>={
  frames(c,p,_rig,v){
    field(c)
    header(c,'Before and after the shutter','Three frames on the same scale')
    const q=cameraPath(v),s=v.shutter*q.T/100,dt=v.interval/1000
    const X=(t:number)=>112+(q.at(t).x-.2)*2640
    const x=X(s-dt),m=X(s),u=X(s+dt)
    tape(c,112,1168,327,8,i=>digits(.2+.05*i,2))
    cameraTriangle(c,x,327,s-dt)
    cameraTriangle(c,m,327,s)
    opacity(c,smooth(p,.67,.86),()=>cameraTriangle(c,u,327,s+dt))
    const times=[s-dt,s,s+dt]
    for(let j=0;j<2;j++){
      const dx=q.at(times[j+1]).x-q.at(times[j]).x
      const left=j?m:x,right=j?u:m,w=mix(left,right,smooth(p,.08+.58*j,.37+.51*j))
      const col=j?C.teal:C.warm
      if(w>left)span(c,left,w,466,col)
      opacity(c,smooth(p,.24+.53*j,.4+.52*j),()=>{
        label(c,value(dx*1000)+' mm',(left+right)/2,512,32,col,'center','mono')
      })
      opacity(c,smooth(p,.49+.39*j,.65+.34*j),()=>{
        label(c,digits(dx/dt,2)+' m/s',(left+right)/2,578,41,col,'center','mono')
      })
    }
    label(c,'m',1234,385,26,C.ink,'center','mono')
  },
  corner(c,p,_rig,v){
    field(c)
    header(c,'Velocity against time','A single speed, two slopes')
    const q=cameraPath(v),s=v.shutter*q.T/100,z=q.at(s)
    const X=(t:number)=>126+481*t,Y=(u:number)=>513-319*u/.8
    const m=X(s),y=Y(z.velocity)
    path(c,[[X(0),176],[X(0),513],[X(2)+58,513]],C.ink,2.4)
    for(let i=0;i<=2;i++){
      upright(c,X(i),513,528)
      label(c,i+' s',X(i),564,31,C.grey,'center','mono')
    }
    label(c,'m/s',69,188,26,C.grey,'center','mono')
    path(c,[[X(0),y],[m,y],[m,513]],C.grey,1.6,[7,7])
    path(c,[[X(0),513],[m,y],[X(2),y]],C.ink,4)
    label(c,'0',89,513,27,C.grey,'right','mono')
    label(c,digits(z.velocity,2),1191,y,35,C.ink,'right','mono')
    const left=smooth(p,.05,.43),right=smooth(p,.49,.87)
    const a=m-368*left,b=m+368*right,h=(513-y)*left*368/481
    if(left)hatch(c,[[a,y+h],[m,y+h],[m,y]],C.warm,11,-1.35,'#F6E4DE',3.4)
    if(right)rule(c,m,b,y,C.teal,7)
    stud(c,m,y,C.warm)
    opacity(c,smooth(p,.27,.42),()=>{
      label(c,'Before',282,246,34,C.ink,'center','display')
      label(c,'+'+digits(z.aLeft,2)+' m/s²',282,299,30,C.warm,'center','mono')
    })
    opacity(c,smooth(p,.66,.84),()=>{
      label(c,'After',858,246,34,C.ink,'center','display')
      label(c,value(z.aRight)+' m/s²',858,299,32,C.teal,'center','mono')
    })
  },
  uncertainty(c,p,_rig,v){
    field(c)
    header(c,'Reading error','One millimeter in just one frame')
    const start=161,end=697,y=309
    tape(c,start,end,y,4,i=>String(i))
    label(c,'mm',769,y+61,29,C.ink,'center','mono')
    const x=start+(end-start)/2
    const amount=smooth(p,.08,.32)
    const pointer=x+(end-start)*amount/4
    upright(c,x,212,y+1,C.grey,1.8)
    indexTab(c,pointer,y)
    if(amount>0)span(c,x,pointer,236,C.warm)
    opacity(c,amount,()=>label(c,'1 mm',x+67,192,32,C.warm,'center','mono'))
    label(c,'Time between frames',419,491,37,C.ink,'center','display')
    const gap=Math.round(mix(v.interval,1,smooth(p,.61,.87)))
    label(c,value(gap,1)+' ms',419,565,55,C.ink,'center','mono')
    opacity(c,smooth(p,.39,.54),()=>{
      label(c,'Slope error',1010,219,43,C.ink,'center','display')
      label(c,'0.001 m',1010,307,42,C.warm,'center','mono')
      rule(c,844,1175,350)
      label(c,value(gap*.001,5)+' s',1010,397,42,C.ink,'center','mono')
      label(c,value(1/gap,5)+' m/s',1010,548,49,C.warm,'center','mono')
    })
  }
}
