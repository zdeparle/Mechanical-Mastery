import { inputShape, toolheadResponse } from '../../src/rigs/vibration'
import type { Illustration, Values } from '../storyboard'
import { printRelease, printStep } from './printer-surface'
import { arrow, box, colors as C, dot, field, header, label, mix, opacity, path, phase, shape, smooth, value, type Pen, type Point } from './pen'
import { at, circle, hatch, rule, screw, span, stud, upright } from './mechanical-etch'

const alloy='#E6E3D9'
const section=(c:Pen,x:number,y:number,w:number,h:number,fill=C.paper,tone=C.ink,r=2)=>{
  box(c,x-1.7,y-1.7,w+3.4,h+3.4,tone,r+1)
  box(c,x,y,w,h,fill,r)
}
function guide(c:Pen,x:number,X:number,y:number){
  hatch(c,[[x,y],[X,y],[X,y+18],[x,y+18]],C.ink,9,-1.05,alloy)
  rule(c,x,X,y+3,C.ink,1.2)
}
function slider(c:Pen,x:number){
  for(const f of [-1,1]){
    const u=x+59*f
    dot(c,u,460,18)
    dot(c,u,460,15,alloy)
    screw(c,u,460,7)
  }
  section(c,x-98,254,196,191,alloy,C.ink,9)
  hatch(c,[[x-99,268],[x-88,256],[x-85,256],[x-85,444],[x-99,436]],C.ink,5,-.88,alloy,1.6)
  const base:Point[]=[[-64,-85],[64,-85],[86,-63],[86,64],[64,86],[-64,86],[-86,64],[-86,-63]]
  at(c,x,349,0,()=>{
    shape(c,base,C.paper,C.ink,2.6)
    for(const i of [-1,1])for(const j of [-1,1])screw(c,61*i,61*j,8.5)
    dot(c,0,0,70)
    dot(c,0,0,67,alloy)
    dot(c,0,0,62)
    for(let k=0;k<7;k++)at(c,0,0,k*circle/7,()=>{
      c.beginPath()
      c.moveTo(3,12)
      c.bezierCurveTo(20,18,25,32,10,56)
      c.bezierCurveTo(0,58,-12,56,-16,52)
      c.bezierCurveTo(-3,43,3,28,-6,13)
      c.fillStyle=alloy
      c.fill()
      path(c,[[8,24],[11,36],[7,47]],C.grey,1.3)
    })
    dot(c,0,0,23,C.ink)
    dot(c,0,0,19,C.paper)
    dot(c,0,0,10,C.ink)
    dot(c,0,0,5,C.paper)
  })
  for(const y of [302,402]){
    section(c,x+98,y-17,19,34,C.paper,C.ink,2)
    screw(c,x+108,y,6.8)
  }
  shape(c,[[x-18,254],[x,230],[x+18,254]],C.action,C.ink,2)
}
function helix(c:Pen,a:number,b:number,y:number){
  const turns=10,rad=30
  function loop(i:number,rear:boolean){
    const curve:Point[]=Array.from({length:21},(_,k)=>{
      const t=i+(k/20+(rear?0:1))*.5
      return [mix(a+17,b-17,t/turns)-10*Math.sin(t*circle),y-rad*Math.cos(t*circle)]
    })
    path(c,curve,C.ink,11)
    path(c,curve,rear?C.steel:alloy,6.4)
    if(!rear)path(c,curve.map(([x,w]):Point=>[x-1,w-1]),C.white,1.8)
  }
  for(const x of [a,b]){
    section(c,x-3,y-rad-10,7,2*rad+20,alloy)
    rule(c,x,x+(x===a?17:-17),y-rad,C.ink,10)
    rule(c,x,x+(x===a?17:-17),y-rad,C.steel,6)
  }
  for(let i=0;i<turns;i++)loop(i,true)
  for(let i=0;i<turns;i++)loop(i,false)
}
function dashpot(c:Pen,x:number,y:number){
  // The piston moves with the mass. The sleeve stays fixed to the frame,
  // even when the equilibrium jumps in the two-step experiment.
  const p=x+322,a=705,b=1096
  section(c,b,y-8,71,16,alloy)
  section(c,a,y-26,b-a,52,'#DCECE9')
  for(const side of [-1,1]){
    const Y=y+side*25
    hatch(c,[[a,Y],[b,Y],[b,Y+side*7],[a,Y+side*7]],C.ink,6,-.96,alloy,1.4)
  }
  for(const u of [a,b-19])section(c,u,y-36,19,72,alloy,C.ink,4)
  section(c,x,y-7,p-x,14,C.paper)
  rule(c,x+3,p-3,y+2,C.grey,1.4)
  section(c,p-8,y-23,18,46,C.teal)
  upright(c,p-3,y-20,y+20,C.paper,1.8)
  for(const u of [p-16,p+16])for(const side of [-1,1])dot(c,u,y+side*17,2.1,C.teal)
}
function head(c:Pen,x:number,center:number,support:number,split:boolean){
  guide(c,66,1187,478)
  path(c,[[center,218],[center,515]],C.teal,2.3,[12,7,2,6])
  hatch(c,[[1167,363],[1196,363],[1196,477],[1167,477]],C.ink,8,-1.11,alloy)
  if(split)guide(c,886,1195,240)
  hatch(c,[[support,259],[support+30,259],[support+30,350],[support,350]],C.ink,7,1.1,alloy)
  if(split)for(const y of [272,334])screw(c,support+15,y,8)
  else{
    hatch(c,[[support,347],[support+30,347],[support+30,370],[support,370]],C.ink,7,1.1,alloy)
  }
  dashpot(c,x+116,402)
  helix(c,x+116,support,302)
  slider(c,x)
  upright(c,center,498,514,C.teal,3.2)
  shape(c,[[center-12,212],[center+12,212],[center,226]],C.teal)
}
function reading(c:Pen,x:number,name:string,text:string,tone=C.ink){
  label(c,name,x,537,29,C.ink,'center','display')
  label(c,text,x,586,34,tone,'center','mono')
}

const spring:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Single lateral mode','Release the head from rest')
  const center=304,k=437
  const q=toolheadResponse(v,0)
  const t=phase(p,.52,.98)*Math.acos(-q.decay/q.omega)/q.wd
  const displacement=p<.52?v.amplitude*smooth(p,.02,.34):Math.max(0,toolheadResponse(v,t).x*1000)
  const x=center+k*displacement
  head(c,x,center,1167,false)
  const thrust=-v.stiffness*displacement
  if(Math.abs(thrust)>.15)arrow(c,[x,188],[x+thrust*5.45,188],C.warm,'load',5,21)
  label(c,'Spring force',624,188,31,C.warm,'center','display')
  label(c,value(v.stiffness)+' kN/m',880,230,29,C.ink,'center','mono')
  label(c,'k',758,230,34,C.ink,'center','italic')
  reading(c,230,'Offset enlarged',displacement.toFixed(3)+' mm',C.warm)
  reading(c,640,'Spring force',value(Math.round(thrust*10)/10)+' N',C.warm)
  reading(c,1041,'Head mass',v.mass.toFixed(2)+' kg')
}

// In this construction the second shift is ideal. The following scene
// asks the learner to choose a delay using the instrument's finite steps.
const delayed:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Ideal timing   /   Two shifts of equilibrium','Move the spring center to the turning point')
  const z=inputShape({...v,profile:2,delay:500/inputShape(v).fd})
  const time=(p-.18)/.43*z.delay
  const amount=time<0?0:time<z.delay?.4*z.first:.4
  const x=.4+1000*z.error(Math.max(0,time)),k=460
  const middle=305+k*amount
  head(c,305+k*x,middle,954+k*amount,true)
  label(c,'Spring center',middle,186,31,C.teal,'center','display')
  label(c,'Anchor',1030,197,30,C.ink,'center','display')
  for(const u of [954,954+k*.4*z.first,954+k*.4])upright(c,u+15,228,242,C.teal,3)
  const force=v.stiffness*(amount-x)
  reading(c,230,'Head travel',x.toFixed(3)+' mm',C.warm)
  reading(c,640,'Spring center',amount.toFixed(3)+' mm',C.teal)
  reading(c,1038,'Spring force',value(Math.round(force*10)/10)+' N',C.violet)
}


const crests:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Plan view   /   Five crests','Measure four gaps at 100 mm/s')
  const T=1/toolheadResponse(v,0).fd,scale=218/(100*T)
  const L=204,X=(cycles:number)=>L+(cycles-1)*218
  const pt=(cycles:number):Point=>[X(cycles),372-toolheadResponse(v,cycles*T).x*1000*scale]
  const profile=Array.from({length:481},(_,i)=>pt(.4+i*5.2/480))
  const lip=(dy:number)=>profile.map(([x,y]):Point=>[x,y+dy])
  shape(c,[...lip(0),...lip(25).reverse()],alloy,C.ink,2.3)
  path(c,lip(7),C.white,4.4)
  path(c,lip(20),C.grey,1.1)
  path(c,[[X(.4),372],[X(5.6),372]],C.grey,1.5,[12,8])
  for(let j=0;j<=4;j++){
    const [x,y]=pt(j+1)
    opacity(c,smooth(p,.03+j*.094,.1+j*.094),()=>{
      stud(c,x,y,C.warm,9)
      path(c,[[x,208],[x,y-15]],C.warm,2,[5,5])
      upright(c,x,187,209,C.ink,2.6)
    })
    if(j>0)opacity(c,smooth(p,.04+j*.094,.125+j*.094),()=>{
      span(c,x-218,x,198)
      label(c,String(j),x-109,239,32,C.ink,'center','mono')
    })
  }
  for(const j of [1,5])path(c,[[X(j),pt(j)[1]+33],[X(j),513]],C.grey,1.6,[8,7])
  opacity(c,smooth(p,.56,.71),()=>{
    span(c,X(1),X(5),512,C.teal)
    label(c,'4 × '+(100*T).toFixed(3)+' mm',640,570,39,C.teal,'center','mono')
  })
}

const decay:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Free decay','Read the next positive peak')
  const trial={...v,damping:mix(.04,v.damping,smooth(p,.05,.54))}
  const Ti=1/toolheadResponse(v,0).fd,T=1/toolheadResponse(trial,0).fd
  const peak=toolheadResponse(trial,T).x*1000
  const L=132,Y=(u:number)=>372-u*399,X=(s:number)=>L+307*s/Ti
  const line=(params:Values)=>Array.from({length:395},(_,i):Point=>{
    const t=Ti*2.3*i/394
    return [X(t),Y(toolheadResponse(params,t).x*1000)]
  })
  rule(c,L,X(2.3*Ti),372,C.ink,2.1)
  upright(c,L,184,559,C.ink,2.4)
  for(let k=-2;k<=2;k++){
    const x=k*.2,y=Y(x)
    rule(c,L-8,L+8,y)
    label(c,value(x,1),L-19,y,27,C.ink,'right','mono')
  }
  label(c,'mm',76,170,27,C.grey,'center','mono')
  for(let k=0;k<=20;k++){
    const x=X(k/1000)
    upright(c,x,368,k%5===0?385:377,C.grey,1.6)
    if(k%5===0)label(c,String(k),x,586,27,C.ink,'center','mono')
  }
  label(c,'ms',X(.022),586,27,C.grey,'center','mono')
  path(c,line(v),C.teal,7.4,[9,9])
  path(c,line(trial),C.warm,3.4)
  for(const k of [0,1]){
    const x=X(T*k),y=Y(k?peak:v.amplitude)
    path(c,[[x,y],[x,372]],C.grey,1.5,[6,7])
    stud(c,x,y,C.warm,8)
  }
  opacity(c,smooth(p,.48,.72),()=>{
    path(c,[[X(T)+14,Y(peak)],[X(T)+64,191],[X(T)+136,191]],C.warm,1.9)
    label(c,peak.toFixed(3)+' mm',X(T)+146,191,31,C.warm,'left','mono')
  })
  const cx=1040
  label(c,'Damping ratio',cx,243,35,C.ink,'center','display')
  label(c,(trial.damping*100).toFixed(1)+'%',cx,303,48,C.warm,'center','mono')
  path(c,[[cx-123,392],[cx-43,392]],C.teal,5,[8,7])
  label(c,'Reference',cx-20,392,29,C.teal,'left')
  rule(c,cx-123,cx-43,456,C.warm,4)
  label(c,'Trial',cx-20,456,29,C.warm,'left')
  label(c,'Initial offset',cx,533,29,C.ink,'center','display')
  label(c,v.amplitude.toFixed(2)+' mm',cx,582,33,C.ink,'center','mono')
}

/** Vector length is force amplitude. The angle between the two copies is
 * the delay multiplied by the drive frequency in radians per second. The
 * displacement chart compares the steady response on a single scale. */
const periodic:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Periodic force','At '+value(v.frequency)+' Hz the delayed forces nearly cancel')
  const pair=inputShape(v),single=inputShape({...v,profile:0})
  const a=single.harmonic(v.frequency),b=pair.harmonic(v.frequency)
  const delay=pair.delay*circle*v.frequency,u=1.5*phase(p,.01,.94)
  const x=266,y=365,r=133
  for(const q of [r,r/2]){
    dot(c,x,y,q+1.2,C.rule)
    dot(c,x,y,q-1.2,C.paper)
  }
  const center:Point=[x,y]
  path(c,[[x-r-30,y],[x+r+30,y]],C.grey,1.5,[8,8])
  path(c,[[x,y-r-24],[x,y+r+24]],C.grey,1.5,[8,8])
  const tip=(angle:number,length:number):Point=>[x+r*Math.cos(angle)*length,y-r*Math.sin(angle)*length]
  const goal=tip(circle*u,1),late=tip(circle*u-delay,pair.second/pair.first)
  arrow(c,center,goal,C.warm,'load',6,26)
  arrow(c,center,late,C.teal,'load',6,26)
  stud(c,x,y,C.ink,7)
  label(c,'Force amplitudes',x,176,32,C.ink,'center','display')
  label(c,'First   '+(v.force*pair.first).toFixed(3)+' N',x,550,31,C.warm,'center','mono')
  label(c,'Later   '+(v.force*pair.second).toFixed(3)+' N',x,593,31,C.teal,'center','mono')
  const L=576,X=(t:number)=>L+415*t,Y=(d:number)=>360-d*202000
  const wave=(drive:typeof a)=>Array.from({length:241},(_,i):Point=>{
    const t=i/160
    return [X(t),Y(drive.at(t/v.frequency))]
  })
  const Y0=Y(0)
  rule(c,L,X(1.5),Y0,C.rule,1.8)
  for(const sign of [-1,1])path(c,[[L,Y(sign*a.amplitude)],[X(1.5),Y(sign*a.amplitude)]],C.grey,1.2,[7,6])
  path(c,wave(a),C.grey,3.6,[12,7])
  path(c,wave(b),C.violet,4.7)
  path(c,[[X(u),211],[X(u),507]],C.ink,1.4,[5,5])
  for(const [k,res] of [a,b].entries())stud(c,X(u),Y(res.at(u/v.frequency)),k?C.violet:C.ink,7.5)
  const m=X(.75)
  label(c,'Steady displacement',m,176,32,C.ink,'center','display')
  label(c,'Single   '+(a.amplitude*1000).toFixed(3)+' mm',m,550,31,C.grey,'center','mono')
  label(c,'Pair    '+(b.amplitude*1000).toFixed(4)+' mm',m,593,31,C.violet,'center','mono')
}

export const ringCuts:Record<string,Illustration>={wall:printRelease,spring,crests,decay}
export const filterCuts:Record<string,Illustration>={corner:printStep,delayed,periodic,quiet:printStep}
