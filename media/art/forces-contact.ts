import { sledBoundary, constantStop } from '../../src/rigs/forces'
import { digits } from '../../src/rigs/format'
import type { Illustration } from '../storyboard'
import {
  arrow, box, colors as C, dot, field, header, label, mix, opacity, path, phase, shape,
  smooth, value, type Pen, type Point
} from './pen'
import { at, circle, hatch, rule, screw, span, stud, upright } from './mechanical-etch'

const metal='#E8E5DD',iron='#C9C7BC'
function plug(c:Pen,x:number,y:number,r:number){
  dot(c,x,y,r+2,C.ink)
  dot(c,x,y,r,C.paper)
  dot(c,x,y,.78*r,C.ink)
  dot(c,x,y,.1*r,C.paper)
  for(let i=0;i<5;i++)dot(c,x+.49*r*Math.cos(i*circle/5),y+.49*r*Math.sin(i*circle/5),.1*r,C.paper)
}

function faceplate(c:Pen,x:number,y:number){
  // Front elevation of the instrument on the sled. Its moving boundary
  // meets the study plate at y, directly under the two fixing screws.
  at(c,x,y,0,()=>{
    hatch(c,[[-175,-17],[175,-17],[175,0],[-175,0]],C.ink,7,1.23,metal,2)
    shape(c,[[-122,-17],[-122,-168],[-111,-179],[111,-179],[122,-168],[122,-17]],C.paper,C.ink,3)
    box(c,-128,-192,256,14,C.ink)
    rule(c,-124,124,-185,C.paper,6)
    path(c,[[-112,-28],[-112,-162],[112,-162],[112,-28],[-112,-28]],C.grey,1.7)
    for(const dx of [-98,98])for(const dy of [-42,-148])screw(c,dx,dy,6)
    box(c,-83,-153,166,57,C.ink,4)
    box(c,-81,-151,162,53,metal,3)
    box(c,-73,-143,146,37,C.ink)
    rule(c,-66,61,-136,C.paper,1.4)
    rule(c,-66,29,-130,C.paper,1.4)
    plug(c,-52,-63,25)
    plug(c,17,-63,20)
    box(c,58,-83,22,38,C.ink,4)
    box(c,60,-81,18,34,C.paper,3)
    dot(c,69,-72,4)
    dot(c,69,-56,5,C.action)
    for(const dx of [-146,146]){
      box(c,dx-10,-28,20,11,C.ink,2)
      rule(c,dx-7,dx+7,-25,C.paper,1.4)
    }
  })
}

function deck(c:Pen,x:number,y:number){
  at(c,x,y,0,()=>{
    hatch(c,[[-199,19],[199,19],[199,33],[-199,33]],C.ink,6,1.2,metal,1.8)
    hatch(c,[[-178,0],[178,0],[178,19],[-178,19]],C.ink,9,-1,C.action,2.6)
    shape(c,[[-192,33],[192,33],[192,76],[-192,76]],C.paper,C.ink,2.8)
    for(let i=-4;i<=4;i++){
      box(c,i*32-9,46,18,14,C.ink,5)
      box(c,i*32-7,48,14,10,iron,4)
    }
    for(const dx of [-169,169])screw(c,dx,54,8)
  })
}

export const bodies:Record<string,Illustration>={
  contact(c,p,_rig,v){
    field(c)
    header(c,'Internal forces','The same joint from both sides')
    const x=386,join=smooth(p,.48,.87),top=391+46*join,base=493-56*join
    const joint=sledBoundary({...v,boundary:1})
    const ratio=joint.mount/joint.forces[0][2]
    // A separated view of ONE interface. The force and its partner
    // terminate at corresponding points on the two cut faces.
    for(const dx of [-146,146])path(c,[[x+dx,top],[x+dx,base]],C.grey,1.6,[7,6])
    deck(c,x,base)
    faceplate(c,x,top)
    const dx=232,T=top-205,B=base+105
    path(c,[[x-dx,T],[x+dx,T],[x+dx,B],[x-dx,B],[x-dx,T]],C.grey,2,[11,9])
    opacity(c,1-smooth(join,.2,.79),()=>{
      const h=90*smooth(p,.03,.21),u=h*ratio
      for(const [y,sign,col] of [[top,1,C.teal],[base,-1,C.violet]] as const){
        path(c,[[x,y],[x+sign*u,y-sign*h]],C.paper,11)
        arrow(c,[x,y],[x+sign*u,y-sign*h],col,'reaction',4.8,17)
        stud(c,x,y,col)
      }
    })
    const location=932
    label(c,'Mount on case',location,207,39,C.teal,'center','display')
    label(c,'Case on sled',location,565,39,C.violet,'center','display')
    const h=108*smooth(p,.01,.26)
    const ax=location-72*(1-join)-h*ratio/2,ay=366+join*27
    const bx=location+72*(1-join)+h*ratio/2,by=391-join*106
    arrow(c,[ax,ay],[ax+ratio*h,ay-h],C.teal,'reaction',5,22)
    arrow(c,[bx,by],[bx-ratio*h,by+h],C.violet,'internal',4,18)
    opacity(c,smooth(p,.79,.93),()=>{
      label(c,'Pair sum = 0 N',location,472,34,C.ink,'center','mono')
    })
  },
  components(c,p,_rig,v){
    field(c)
    header(c,'At the tow eye','How much weight comes off the floor?')
    const r=sledBoundary(v),L=191,B=494,U=17
    const u=L+r.cableX*U,y=B-r.cableY*U,angle=-v.angle*circle/360
    const pull=smooth(p,.02,.3),vertical=smooth(p,.3,.77)
    const reach=Math.hypot(u-L,B-y)
    hatch(c,[[77,552],[148,B-27],[L,B-59],[L+42,B-36],[L+50,B+24],[138,568],[77,568]],C.ink,9,-1.2,metal)
    at(c,L,B,angle,()=>{
      const end=reach-42
      shape(c,[[0,-12],[end,-12],[end,12],[0,12]],metal,C.ink,2)
      for(let k=45;k<end-6;k+=13){
        path(c,[[k-9,11],[k+5,-10]],C.ink,1.2)
        path(c,[[k-5,11],[k+9,-10]],C.grey,1.2)
      }
      hatch(c,[[50,-22],[100,-22],[100,22],[50,22]],C.ink,7,1.37)
      for(const k of [57,93])upright(c,k,-21,21,C.ink,2)
    })
    plug(c,L,B,32)
    screw(c,L,B,16)
    arrow(c,[L,B],[L+pull*(u-L),B+pull*(y-B)],C.warm,'load',5.6,23)
    rule(c,L,u+51,B,C.grey,1.8)
    path(c,[[u,B],[u,y]],C.grey,1.5,[8,7])
    arrow(c,[u,B],[u,mix(B,y,vertical)],C.teal,'reaction',4.3,20)
    path(c,[[u-22,B],[u-22,B-22],[u,B-22]],C.ink,2)
    c.beginPath()
    c.arc(L,B,138,angle,0)
    c.strokeStyle=C.ink
    c.lineWidth=2.2
    c.stroke()
    label(c,value(v.angle)+'°',377,448,31,C.ink,'center','mono')
    label(c,value(v.pull)+' N',357,314,40,C.warm,'center','mono')
    opacity(c,vertical,()=>label(c,value(r.cableY)+' N',u+29,362,33,C.teal,'left','mono'))
    const x=988
    label(c,'Floor reaction',x,220,42,C.ink,'center','display')
    const load=r.normal
    opacity(c,smooth(p,.69,.86),()=>label(c,digits(load,2)+' N',x,300,53,C.teal,'center','mono'))
    const floor=551
    hatch(c,[[798,floor],[1182,floor],[1182,floor+33],[798,floor+33]],C.ink,10,-1.06,metal)
    const level=floor-load*1.51
    arrow(c,[x,floor],[x,mix(floor,level,vertical)],C.teal,'reaction',5,24)
    rule(c,x-56,x+56,floor-sledBoundary(v,0).normal*1.51,C.grey,2)
    opacity(c,vertical,()=>{
      label(c,digits(sledBoundary(v,0).normal,2)+' N',x+68,346,26,C.grey,'left','mono')
      arrow(c,[x+102,level],[x+102,floor-sledBoundary(v,0).normal*1.51],C.warm,'dimension',2.5,10)
      label(c,'−'+value(r.cableY)+' N',x+125,level-9,25,C.warm,'left','mono')
    })
  },
  ease(c,p,_rig,v){
    field(c)
    header(c,'Horizontal force at the joint','The mount force reverses')
    const part=1-smooth(p,.04,.86)
    const q=sledBoundary(v,part),x=378,y=466
    deck(c,x,y)
    faceplate(c,x,y)
    const length=q.mount*67
    if(length){
      path(c,[[x,y],[x+length,y]],C.paper,17)
      arrow(c,[x,y],[x+length,y],C.violet,'internal',5,17)
    }
    stud(c,x,y,C.violet)
    arrow(c,[x-135,208],[x+136,208],C.gold,'motion',4,21)
    label(c,'Still sliding right',x,246,30,C.gold,'center','mono')
    const L=740,R=1160,Y=376
    const u=(force:number)=>L+force*(R-L)/v.pull
    label(c,'Cable tension',944,219,39,C.ink,'center','display')
    label(c,digits(v.pull*part,2)+' N',944,293,47,C.ink,'center','mono')
    rule(c,L,R,Y,C.ink,2.5)
    for(let i=0;i<=30;i++)upright(c,u(i),Y,u(i)===L||i%5===0?Y+16:Y+9,C.ink,1.7)
    const threshold=v.drag/Math.cos(v.angle*circle/360)
    upright(c,u(threshold),Y-27,Y+25,C.teal,3)
    stud(c,u(v.pull*part),Y,C.action,10)
    label(c,'Mount on case',944,472,39,C.ink,'center','display')
    label(c,(q.mount>0?'+':'')+digits(q.mount,3)+' N',944,552,47,C.violet,'center','mono')
  }
}

function slider(c:Pen,x:number,level:number,gap:number){
  const h=level-gap
  hatch(c,[[x-55,h-21],[x+55,h-21],[x+55,level-79],[x-55,level-79]],C.ink,8,-1.18,iron)
  hatch(c,[[x-86,h-21],[x+86,h-21],[x+86,h],[x-86,h]],C.ink,9,-1,C.action)
  shape(c,[[x-111,level-146],[x+111,level-146],[x+111,level-79],[x-111,level-79]],C.paper,C.ink,3)
  for(const a of [-71,71])screw(c,x+a,level-113,16)
  shape(c,[[x-16,level-122],[x+16,level-122],[x,level-99]],C.warm)
  rule(c,x-109,x+109,level-85,C.grey,1.2)
}
export const brakingCuts:Record<string,Illustration>={
  lift(c,p,_rig,v){
    field(c)
    header(c,'At the end of the ramp','The shoe lifts at zero speed')
    const t=mix(.5,.77,phase(p,.02,.9))
    const q=constantStop(v.mass,v.speed,v.brake,t)
    const x=545-5880*(q.stroke-q.x),y=447
    const gap=36*smooth(t,q.stop,q.stop+.04)
    hatch(c,[[77,y],[768,y],[768,y+48],[77,y+48]],C.ink,8,1.1,metal)
    rule(c,77,768,y+6,C.ink,4)
    for(const u of [123,322,521,720])screw(c,u,y+27,9)
    slider(c,x,y,gap)
    if(!q.stopped)arrow(c,[x-91,y-10],[x-209,y-10],C.warm,'load',5,24)
    if(q.final)arrow(c,[x,248],[x+q.final*340,248],C.gold,'motion',4.6,22)
    if(gap>0)opacity(c,gap/36,()=>{
      path(c,[[x+26,y-gap/2],[x+82,y-gap/2],[716,347]],C.grey,2)
      stud(c,x+26,y-gap/2,C.teal,6)
      label(c,'Gap',726,310,34,C.teal,'center','display')
    })
    label(c,q.stopped?'Released':'Brake engaged',418,559,43,q.stopped?C.teal:C.warm,'center','display')
    const X=1017
    for(const [k,v0] of [['Time',digits(t,3)+' s'],['Speed',digits(q.final,3)+' m/s'],['Force on sled',value(q.stopped?0:-v.brake)+' N']].entries()){
      const [title,text]=v0
      const u=202+k*144
      label(c,title,X,u,33,C.ink,'center','display')
      label(c,text,X,u+60,42,k===2?C.warm:C.ink,'center','mono')
    }
  },
  triangle(c,p,_rig,v){
    field(c)
    header(c,'Stopping distance','Only the sloping segment adds travel')
    const t=v.record*phase(p,.01,.87)
    const q=constantStop(v.mass,v.speed,v.brake,t)
    const X=(time:number)=>144+472*time,Y=(speed:number)=>406-94*speed
    const x=X(Math.min(t,q.stop)),y=Y(q.final)
    if(t>0)hatch(c,[[X(0),Y(v.speed)],[X(0),406],[x,406],[x,y]],C.warm,11,-1.1,'#F4E7D7')
    path(c,[[X(0),Y(v.speed)],[X(q.stop),406],[X(v.record),406]],C.ink,3.8)
    upright(c,X(0),176,422)
    label(c,'m/s',107,177,27,C.grey,'right','mono')
    for(const a of [0,2])label(c,String(a),107,Y(a),29,C.ink,'right','mono')
    path(c,[[X(t),y],[X(t),406]],C.grey,2,[6,6])
    stud(c,X(t),y)
    label(c,'2 s',X(v.record),457,30,C.ink,'center','mono')
    span(c,X(0),X(q.stop),444)
    label(c,'2/3 s',X(q.stop/2),487,31,C.ink,'center','mono')
    const distance=X(q.stop)-X(0)
    rule(c,X(0),X(0)+distance,559,C.grey,2.5)
    rule(c,X(0),X(0)+distance*q.x/q.stroke,559,C.warm,11)
    for(const pos of [X(0),X(0)+distance])upright(c,pos,540,577)
    label(c,'Distance',827,220,38,C.ink,'center','display')
    label(c,digits(q.x,4)+' m',827,302,58,C.warm,'center','mono')
    opacity(c,smooth(t,q.stop,q.stop+.26),()=>{
      label(c,'½ × 2 m/s × 2/3 s = 2/3 m',865,551,33,C.warm,'center','mono')
    })
  },
  doubled(c,p,_rig,v){
    field(c)
    header(c,'Same mass and brake force','Double the speed at entry')
    const ratio=1+smooth(p,.04,.68)
    const q=constantStop(v.mass,v.speed*ratio/2,v.brake,v.record)
    const X=(t:number)=>148+435*t,Y=(u:number)=>511-78*u
    const a=X(q.stop),h=Y(v.speed*ratio/2)
    hatch(c,[[X(0),Y(0)],[X(0),h],[a,Y(0)]],C.warm,12,1.1,'#FAEBDF',3)
    upright(c,X(0),178,520)
    rule(c,X(0),751,Y(0))
    label(c,'m/s',116,170,25,C.grey,'right','mono')
    for(const k of [0,2,4])label(c,String(k),110,Y(k),29,C.ink,'right','mono')
    const b=X(2/3)
    path(c,[[X(0),Y(2)],[b,Y(0)]],C.ink,3,[8,7])
    opacity(c,smooth(p,.66,.85),()=>{
      // The mid-segments divide the final triangle into four congruent copies.
      path(c,[[X(0),Y(2)],[b,Y(2)],[b,Y(0)]],C.ink,3.1)
      for(const [i,[x,y]] of [[236,460],[231,296],[333,411],[522,460]].entries()){
        dot(c,x,y,24,C.paper)
        label(c,String(i+1),x,y,31,C.ink,'center','mono')
      }
    })
    span(c,X(0),a,544)
    label(c,digits(q.stop,3)+' s',(X(0)+a)/2,591,32,C.ink,'center','mono')
    label(c,'Approach speed',1001,242,42,C.ink,'center','display')
    label(c,digits(v.speed*ratio/2,2)+' m/s',1001,319,47,C.ink,'center','mono')
    label(c,'Stopping distance',1001,433,42,C.ink,'center','display')
    label(c,digits(q.stroke,3)+' m',1001,508,51,C.warm,'center','mono')
  }
}
