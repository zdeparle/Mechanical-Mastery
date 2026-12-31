import { pulley, rotorDrive } from '../../src/rigs/vibration'
import type { Illustration } from '../storyboard'
import { arrow, box, colors as C, dot, field, header, label, mix, opacity, path, phase, shape, smooth, value, type Pen, type Point } from './pen'
import { at, circle, hatch, indexTab, rule, screw, span, stud, upright } from './mechanical-etch'

const alloy='#ECE9E0',positive='#FCE0CE',negative='#DAECE7'
const polar=(x:number,y:number,r:number,a:number):Point=>[x+r*Math.sin(a),y-r*Math.cos(a)]
function arc(c:Pen,x:number,y:number,r:number,a:number,b:number,color:string,width:number){
  c.beginPath()
  c.arc(x,y,r,a-Math.PI/2,b-Math.PI/2,b<a)
  c.strokeStyle=color
  c.lineWidth=width
  c.stroke()
}
function shaft(c:Pen,x:number,y:number,r:number,angle:number){
  at(c,x,y,angle,()=>{
    dot(c,0,0,r)
    dot(c,0,0,r-3,C.paper)
    dot(c,0,0,.896*r)
    dot(c,0,0,.896*r-2,alloy)
    dot(c,0,0,.675*r)
    dot(c,0,0,.675*r-2,C.paper)
    for(let i=0;i<6;i++)at(c,0,0,(i+.5)*circle/6,()=>{
      dot(c,0,-.465*r,.114*r)
      arc(c,0,-.465*r,.09*r,1.7,4.1,C.steel,1.6)
    })
    for(let i=0;i<48;i++)at(c,0,0,i*circle/48,()=>{
      upright(c,0,-r+3,-r+.096*r,C.ink,1.35)
      if(i%4===0)screw(c,0,-.78*r,r*.045)
    })
    upright(c,0,-r,-.18*r,C.action,6)
    screw(c,0,0,.21*r)
    arc(c,0,0,r*.25,.81,5.35,C.ink,1.7)
  })
}
function loop(c:Pen,x:number,y:number,end:number,r:number,angle:number){
  const pitch=circle*r/48,dy=14
  for(const sign of [-1,1]){
    const base=y+sign*r
    rule(c,x,end,base+sign*dy/2,C.ink,dy)
    const phase=(sign<0?angle*r:Math.PI*r-angle*r)
    const offset=x+(phase%pitch+pitch)%pitch
    for(let u=offset;u<end;u+=pitch)upright(c,u,base+sign*2,base+sign*(dy-2),C.paper,1.5)
  }
  arc(c,x,y,r+dy/2,-Math.PI,0,C.ink,dy)
  for(let k=0;k<48;k++){
    const a=(angle+k*circle/48)%circle
    if(a>Math.PI)path(c,[polar(x,y,r+2,a),polar(x,y,r+dy-2,a)],C.paper,1.5)
  }
  shaft(c,x,y,r,angle)
}

const unwrap:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Straight belt run   /   No slip','Unroll the pitch circle')
  const x=261,y=393,r=131,s=r/v.radius
  const theta=circle*smooth(p,.01,.45)
  const a=pulley(v,theta/pulley(v).angle)
  const edge=x+s*1000*a.x
  loop(c,x,y,1188,r,a.angle)
  const bottom=y-r-15
  path(c,[[x,bottom-8],[x,196]],C.grey,1.6,[6,6])
  path(c,[[edge,bottom-8],[edge,196]],C.warm,1.6,[6,6])
  if(edge-x>1)span(c,x,edge,200,C.warm)
  upright(c,edge,bottom-10,bottom+14,C.action,6.8)
  label(c,p<.58?'Belt travel':'One full turn',603,347,33,C.ink,'left','display')
  label(c,(1000*a.x).toFixed(2)+' mm',1109,347,37,C.warm,'right','mono')
  const one=smooth(p,.59,.85)
  opacity(c,smooth(p,.53,.63),()=>{
    const tip=polar(x,y,r,one)
    path(c,[[x,y],[x,y-r]],C.violet,3.4)
    path(c,[[x,y],tip],C.violet,4.6)
    arc(c,x,y,48,0,one,C.violet,3)
    arc(c,x,y,r,0,one,C.teal,8)
    rule(c,x,x+one*r,bottom-5,C.teal,7.3)
    stud(c,...tip,C.teal,6)
    label(c,'Arc  rθ',603,433,33,C.ink,'left','display')
    label(c,(v.radius*one).toFixed(2)+' mm',1109,433,35,C.teal,'right','mono')
    label(c,'r = '+value(v.radius)+' mm',x,588,31,C.violet,'center','mono')
  })
  label(c,one>0?'One radian feeds one radius':'One turn feeds one circumference',857,588,32,C.ink,'center','display')
}

const ticks:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Shaft encoder   /   500 ticks per turn','Read a fraction of a turn')
  const count=500,n=8,x=283,y=365,r=176
  const angle=circle*n/count*phase(p,.06,.75)
  const pitch=circle*v.radius/count
  dot(c,x,y,r+4)
  dot(c,x,y,r+1,C.paper)
  for(let k=0;k<count;k++)at(c,x,y,angle+circle*k/count,()=>{
    upright(c,0,-r+5,k%10===0?-r+34:-r+25,k%10===0?C.warm:C.ink,1.04)
  })
  shaft(c,x,y,r-41,angle)
  arc(c,x,y,r+3,0,n*circle/count,C.warm,6)
  path(c,[[x+25,y-r-4],[x+142,180],[540,180]],C.warm,1.8)
  label(c,'500 ticks',x,588,35,C.ink,'center','mono')
  const L=581,R=1189,step=(R-L)/n
  const position=L+step*(angle*count/circle)
  box(c,L-30,315,R-L+60,83,C.ink,5)
  box(c,L-27,318,R-L+54,77,alloy,3)
  for(let k=0;k<=n;k++){
    const u=L+k*step
    upright(c,u,319,385,C.ink,4)
    label(c,String(k),u,438,27,C.ink,'center','mono')
  }
  span(c,L,L+step,242,C.warm)
  label(c,'1 tick',L+step/2,197,30,C.warm,'center','mono')
  indexTab(c,position,310)
  upright(c,position,318,394,C.action,4)
  label(c,'Unwrapped scale',894,504,33,C.ink,'center','display')
  opacity(c,smooth(p,.32,.69),()=>label(c,'2πr / 500 ≈ '+pitch.toFixed(3)+' mm',899,579,35,C.warm,'center','mono'))
}

const turning:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Steady angular speed','A tooth turns. The head travels straight.')
  const r=113,x=301,y=349
  const q=pulley(v,.8*phase(p,.03,.91)*.48)
  const angle=q.angle
  const h=655+angle*r
  loop(c,x,y,1205,r,angle)
  // A moving clamp takes motion only from the straight upper run.
  hatch(c,[[565,373],[1205,373],[1205,390],[565,390]],C.ink,6,1.15,alloy,2)
  for(const u of [h-42,h+42]){
    dot(c,u,360,13)
    screw(c,u,360,8)
  }
  const shapeHead:Point[]=[[h-72,243],[h+72,243],[h+72,344],[h+64,352],[h-64,352],[h-72,344]]
  shape(c,shapeHead,C.paper,C.ink,2.9)
  box(c,h-72,244,144,16,C.ink)
  rule(c,h-61,h+61,252,C.action,5)
  for(const u of [h-55,h+55])for(const w of [277,338])screw(c,u,w,8)
  dot(c,h,304,36,C.ink)
  dot(c,h,304,33,alloy)
  for(let i=0;i<7;i++)at(c,h,304,i*circle/7,()=>{
    shape(c,[[-4,8],[-6,24],[0,29],[7,25],[4,11]],C.ink)
  })
  screw(c,h,304,9)
  const rim=polar(x,y,r,angle)
  const vector:Point=[rim[0]+124*Math.cos(angle),rim[1]+124*Math.sin(angle)]
  for(const w of [10,5]){
    arrow(c,rim,vector,w===10?C.paper:C.gold,'motion',w,22)
    arrow(c,rim,[x,y],w===10?C.paper:C.warm,'load',w,22)
  }
  stud(c,...rim,C.warm)
  arrow(c,[h,200],[h+124,200],C.gold,'motion',5,22)
  for(const [u,tag,text,tone] of [[x,'Inward acceleration',value(q.normal)+' m/s²',C.warm],[895,'Head acceleration',value(q.tangent)+' m/s²',C.ink]] as const){
    label(c,tag,u,552,32,C.ink,'center','display')
    label(c,text,u,593,34,tone,'center','mono')
  }
}

const areas:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Motor speed against time','The two signed areas cancel')
  const L=228,X=(f:number)=>L+943*f,B=355
  const rpm=(u:number)=>pulley(v,u).omega*60/circle
  const point=(u:number):Point=>[X(u),B-.48*rpm(u)]
  const now=phase(p,.02,.81),middle=-v.speed/(v.rate*v.duration)
  const arc=pulley(v,middle).angle/circle
  const fill=(i:number,j:number,color:string)=>{
    const profile:Point[]=[[X(i),B],point(i),point(j),[X(j),B]]
    hatch(c,profile,color,11,i?1:-1,i?negative:positive,1.7)
    path(c,[point(i),point(j)],color,4.6)
  }
  fill(0,Math.min(now,middle),C.warm)
  if(now>middle)fill(middle,now,C.teal)
  rule(c,L-8,X(1)+20,B,C.ink,2.5)
  upright(c,L,187,512,C.ink,2.5)
  label(c,'rpm',102,173,27,C.grey,'center','mono')
  for(const i of [0,middle,1]){
    const y=point(i)[1],x=X(i)
    rule(c,L-7,L+7,y,C.ink)
    label(c,(i===0?'+':'')+value(rpm(i)),L-21,y,30,C.ink,'right','mono')
    upright(c,x,B-8,B+8,C.ink,2.1)
    label(c,value(i*v.duration)+' s',x,549,28,C.ink,'center','mono')
  }
  const pos=point(now)
  stud(c,...pos,now<middle?C.warm:C.teal,8)
  opacity(c,smooth(p,.29,.45),()=>label(c,'+'+value(arc,3)+' turn',435,439,36,C.warm,'center','mono'))
  opacity(c,smooth(p,.69,.82),()=>label(c,'−'+value(arc,3)+' turn',961,270,36,C.teal,'center','mono'))
  opacity(c,smooth(p,.78,.89),()=>label(c,'Net rotation   0 turns',710,599,29,C.ink,'center','mono'))
}

export const driveCuts:Record<string,Illustration>={unwrap,ticks,turning,areas}


function torque(c:Pen,x:number,y:number,r:number,a:number,angle:number,color:string){
  if(Math.abs(angle)<.01)return
  const end=a+angle
  arc(c,x,y,r,a,end,color,6.5)
  at(c,...polar(x,y,r,end),end+(angle<0?Math.PI:0),()=>{
    shape(c,[[0,0],[-23,12],[-23,-12]],color)
  })
}
const torques:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Shaft torque','Take drag out of the drive torque')
  const x=306,y=380,R=178
  const pulse=rotorDrive(v,.55*phase(p,.04,.91))
  shaft(c,x,y,128,.5*pulse.omega*pulse.time)
  const turn=3.4
  torque(c,x,y,R,-2.74,turn*smooth(p,.02,.3),C.warm)
  torque(c,x,y,R,2.28,-turn*(v.drag/v.torque)*smooth(p,.29,.53),C.teal)
  label(c,'Drive',x+144,209,31,C.warm,'left','display')
  label(c,'Drag',x+171,492,31,C.teal,'left','display')
  for(const [i,[name,number,tone]] of ([
    ['Motor',v.torque,C.warm],
    ['Drag',-v.drag,C.teal],
    ['Available',pulse.total*pulse.alpha,C.ink],
  ] as const).entries()){
    const y0=252+i*137
    opacity(c,smooth(p,i*.26,i*.26+.18),()=>{
      if(i===2)rule(c,665,1183,y0-73,C.ink,2.5)
      label(c,name,665,y0,35,C.ink,'left','display')
      label(c,(number>0?'+':'')+value(number)+' N·m',1183,y0,40,tone,'right','mono')
    })
  }
}
const twice:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Hold angular acceleration fixed','A larger radius demands more belt force')
  const x=278,y=389,r=84*(1+smooth(p,.05,.79))
  const t=phase(p,.02,.91)*v.duration*.001
  const alpha=rotorDrive(v).alpha
  const a=.5*alpha*t*t
  shaft(c,x,y,r,a)
  const tip:Point=[x,y-r]
  const clamp=460
  rule(c,x,clamp,y-r,C.ink,9)
  for(let u=x+9;u<clamp;u+=10)upright(c,u,y-r-3,y-r+3,alloy,1.5)
  box(c,clamp-24,y-r-12,48,53,C.ink,5)
  box(c,clamp-21,y-r-9,42,46,alloy,4)
  screw(c,clamp,y-r+21,11)
  arrow(c,[clamp,y-r],[clamp+r,y-r],C.warm,'load',5,22)
  arrow(c,tip,[x-r,y-r],C.teal,'reaction',5,22)
  rule(c,x-9,x+9,y,C.paper,7)
  upright(c,x,y-r,y,C.paper,9)
  upright(c,x,y-r,y,C.violet,4)
  stud(c,...tip,C.violet,7.5)
  stud(c,x,y,C.violet,7.5)
  label(c,'Belt on pulley',x-70,y-r-34,27,C.teal,'center','display')
  label(c,'Belt on head',clamp+50,y-r-34,27,C.warm,'center','display')
  const a0=305
  label(c,'Radius r',x,594,31,C.violet,'center','display')
  for(const [i,[text,formula,tone]] of ([
    ['Acceleration','a = rα',C.warm],
    ['Head force','F = ma',C.warm],
    ['Load torque','T = Fr',C.teal],
  ] as const).entries()){
    const u=a0-54+i*128
    opacity(c,smooth(p,i*.24,i*.24+.14),()=>{
      label(c,text,655,u,35,C.ink,'left','display')
      label(c,formula,1195,u,43,tone,'right','mono')
      if(i<2)rule(c,655,1195,u+62,C.rule,1.7)
    })
  }
}
const units:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Shaft and load','Convert both factors of length')
  const q=rotorDrive(v),J=q.total*1e6
  const x=179,y=245,R=265
  const sq:Point[]=[[x,y],[x+R,y],[x+R,y+R],[x,y+R]]
  hatch(c,sq,C.ink,13,.98,alloy)
  box(c,x+22,y+71,R-44,123,C.paper,4)
  label(c,'1 mm²',x+R/2,y+132,43,C.ink,'center','mono')
  span(c,x,x+R,201)
  label(c,'1 mm',x+R/2,169,27,C.ink,'center','mono')
  path(c,[[x-55,y],[x-32,y]],C.ink,2)
  path(c,[[x-55,y+R],[x-32,y+R]],C.ink,2)
  arrow(c,[x-45,y],[x-45,y+R],C.ink,'dimension',2.7,16)
  label(c,'1 mm',x-88,y+R/2,27,C.ink,'center','mono')
  opacity(c,smooth(p,.55,.76),()=>{
    label(c,'0.001 m × 0.001 m',x+R/2,583,32,C.violet,'center','mono')
  })
  const U=628,W=543,M=U+W*q.load/q.total
  const terms=[
    {name:'Head',u:U,end:M,tone:C.warm,face:positive,J:q.load*1e6},
    {name:'Shaft',u:M,end:U+W,tone:C.teal,face:negative,J:v.rotor}
  ]
  for(const [i,d] of terms.entries()){
    const cx=(d.u+d.end)/2
    opacity(c,smooth(p,i*.25,i*.25+.15),()=>{
      label(c,d.name,cx,222,32,d.tone,'center','display')
      hatch(c,[[d.u,265],[d.end,265],[d.end,338],[d.u,338]],d.tone,11,i?.96:-.96,d.face,2.6)
      box(c,cx-42,273,84,57,C.paper,5)
      label(c,value(d.J),cx,301,33,d.tone,'center','mono')
    })
  }
  const cx=U+W/2
  opacity(c,smooth(p,.36,.55),()=>{
    span(c,U,U+W,376)
    label(c,value(J)+' kg·mm²',cx,437,36,C.ink,'center','mono')
  })
  opacity(c,smooth(p,.74,.88),()=>{
    label(c,q.total.toFixed(6)+' kg·m²',cx,550,42,C.violet,'center','mono')
  })
}
const match:Illustration=(c,p,_rig,v)=>{
  field(c)
  header(c,'Peak acceleration','When the two inertias match')
  const state={...v,mass:v.mass*(1+smooth(p,.43,.84))}
  const rStar=Math.sqrt(v.rotor/state.mass)
  const q=rotorDrive({...state,radius:rStar})
  const L=141,R=770,B=508,Y=(a:number)=>B-a*18.5,X=(r:number)=>L+(r-5)*(R-L)/20
  const curve=(mass:number)=>Array.from({length:211},(_,k):Point=>{
    const r=5+20*k/210
    return [X(r),Y(rotorDrive({...state,mass,radius:r}).a)]
  })
  label(c,'m/s²',91,180,28,C.grey,'center','mono')
  path(c,[[L,192],[L,B],[R+11,B]],C.ink,2.5)
  for(let i=0;i<=3;i++){
    const y=Y(i*5)
    rule(c,L-9,L+9,y)
    label(c,String(i*5),L-24,y,28,C.ink,'right','mono')
  }
  for(let i=5;i<=25;i+=5){
    const x=X(i)
    upright(c,x,B-7,B+8)
    label(c,String(i),x,B+40,28,C.ink,'center','mono')
  }
  label(c,'Radius in mm',(L+R)*.5,593,29,C.ink,'center','display')
  if(state.mass>v.mass)path(c,curve(v.mass),C.grey,2.3,[10,8])
  const x=X(rStar),y=Y(q.a)
  path(c,[[x,y],[x,B]],C.warm,2.2,[7,8])
  path(c,curve(state.mass),C.ink,4)
  stud(c,x,y,C.warm,9)
  label(c,value(rStar,2)+' mm',x+27,y-37,31,C.warm,'left','mono')
  const cx=1033
  for(const [i,[text,number,tone]] of ([
    ['Moving mass',state.mass.toFixed(2)+' kg',C.ink],
    ['Shaft inertia',value(v.rotor)+' kg·mm²',C.teal],
    ['Reflected inertia',value(q.load*1e6)+' kg·mm²',C.warm],
  ] as const).entries()){
    label(c,text,cx,213+146*i,31,C.ink,'center','display')
    label(c,number,cx,266+146*i,38,tone,'center','mono')
  }
}

export const inertiaCuts:Record<string,Illustration>={torques,twice,units,match}
