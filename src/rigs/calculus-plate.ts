import { Axon } from './axon'
import { readable } from './format'
import { transitionGap } from './physics'
import { accent, ink, iris, mint, muted, paper, part, tau, wash } from './plate'
import type { Plate } from './plate'
import type { DollyFrame } from './calculus'
import type { Point } from './types'

type Move=DollyFrame['q']
type Marks=Extract<DollyFrame,{kind:'marks'}>
type Shutter=Extract<DollyFrame,{kind:'shutter'}>
type Command=Extract<DollyFrame,{kind:'command'}>

/** The three reference frames sit on the same optical index. The carriage,
 * measuring tape and section plane share one projection for every azimuth. */
function bed(a:Axon) {
  const p=a.p
  for(const x of [-363,363]){
    p.shadow(...a.q(x+8,0,0),98,19,.75)
    a.block(x-44,-82,0,88,164,9,'hatched')
    a.block(x-27,-56,9,54,112,14)
    for(const side of [-1,1])a.screw(x+32*side,-67,9,7)
  }
  a.block(-427,-55,23,854,110,17,'hatched')
  a.block(-427,-57,32,854,7,6)
  for(const y of [41,-41]){
    a.block(-427,y-11,40,854,22,8,'dark')
    a.block(-427,y-9,48,854,18,6)
    a.line([-426,y-6,54],[426,y-6,54],ink,.9)
  }
  for(let x=-400;x<=400;x+=100){
    a.plane([x,0,40],'top',()=>{
      p.circle(0,0,7,paper,ink,1.2)
      p.circle(0,0,4,ink)
    })
  }
  for(const x of [-416,416]){
    a.block(x-10,-55,54,20,110,15)
    for(const y of [41,-41])a.screw(x,y,69,6)
    a.plane([x,-55,61.5],'front',()=>p.bolt(0,0,4))
  }
}

/** A datum painted at the tread moves by the signed travel divided by the
 * wheel radius in this drawing. Reversing the command unwinds the wheel. */
function truck(a:Axon,x:number,travel:number) {
  const p=a.p,e=p.explode,base=54+31*e
  for(const side of [-1,1]){
    const X=x+side*54,z=base+18
    if(e)a.witness([X,-41,54],[X,-41,z])
    a.tube([X,49,z],[X,-49,z],5,'dark')
    for(const y of [41,-41]){
      if(y<0)a.block(X-10,-31,z-5,20,62,25,'hatched')
      a.tube([X,y+8,z],[X,y-8,z],18,'hatched')
      a.plane([X,y-8,z],'front',()=>p.bearing(0,0,17.5,travel/18,true))
    }
  }
  const deck=base+38
  a.block(x-78,-57,deck,156,114,12)
  a.block(x-73,-53,deck+12,146,106,4,'dark')
  // This bent tab carries the index to the tape in front of the wheels.
  a.block(x-9,-64,deck+5,18,7,7,'study')
  a.plane([x,-64,deck+8],'front',()=>{
    p.face([[-9,0],[9,0],[7,39],[0,48],[-7,39]],part,0,0,1.7)
    p.line(0,20,0,46,paper,1.8)
    p.bolt(0,7,3.7)
  })
  const z=deck+16+24*e
  if(e)for(const dx of [-48,48])for(const dy of [-28,28]){
    a.plane([x+dx,dy,deck+16],'top',()=>p.circle(0,0,5,paper,ink,1))
    a.witness([x+dx,dy,deck+16],[x+dx,dy,z])
  }
  a.block(x-65,-42,z,130,84,9,'hatched')
  for(const dx of [-48,48])for(const dy of [28,-28])a.screw(x+dx,dy,z+9,6,17*e)
  a.tube([x,0,z+9],[x,0,z+15],34,'hatched')
  if(e){
    a.witness([x,0,z+15],[x,0,z+15+40*e])
    a.tube([x,0,z+15],[x,0,z+15+17*e],7,'hatched')
  }
  return z+15+40*e
}

function objective(a:Axon,x:number,z:number){
  const p=a.p
  // Bayonet, focus, aperture and hood. Fine divisions lie on the ring,
  // including the index the operator follows in the three-frame view.
  const ring=(start:number,end:number,r:number,finish:'dark'|'plain'|'hatched'|'study'='plain')=>
    a.tube([x+start,0,z],[x+end,0,z],r,finish,1.65)
  ring(44,53,35,'dark')
  ring(53,59,39)
  ring(59,71,37,'hatched')
  ring(71,75,39)
  ring(75,81,38,'study')
  ring(81,93,37)
  if(!p.reduced)for(let i=0;i<29;i++){
    const t=-1.77+i*.099,y=-37*Math.cos(t),h=37*Math.sin(t)
    a.line([x+82,y,z+h],[x+(i%5?86:90),y,z+h],ink,1)
  }
  ring(93,98,40)
  ring(98,119,42,'hatched')
  ring(119,123,40)
  ring(123,132,43,'dark')
  ring(132,139,44)
  a.plane([x+139,0,z],'right',()=>{
    p.circle(0,0,40,wash,ink,1.7)
    p.circle(0,0,36,ink)
    p.circle(0,0,29,muted,paper,1)
    p.circle(0,0,26,ink)
    p.arc(0,0,23,.24,1.94,wash,1)
    p.arc(0,0,20,3.32,4.5,paper,2.5)
    p.arc(0,0,17,3.27,4.04,wash,1.4)
    p.circle(8,9,3,wash)
  })
}

function camera(a:Axon,x:number,z:number){
  const p=a.p
  a.block(x-93,-37,z+10,15,74,68,'hatched')
  a.block(x-79,-45,z,123,90,85)
  a.plane([x,-45,z+85],'front',()=>{
    p.box(-74,5,112,75,paper,ink,5,1.8)
    p.box(-70,9,70,67,wash,ink,4,1.3)
    p.box(-64,14,58,25,paper,ink,1,1.5)
    for(let i=-60;i<=-11;i+=4)p.line(i,18,i,34,ink,1.9)
    p.box(-64,44,32,25,paper,ink,3,1.2)
    p.box(-60,48,24,17,ink)
    p.line(-56,60,-40,60,paper,1)
    p.line(-56,56,-46,56,paper,1)
    p.bearing(-17,56,10)
    for(const y of [13,72])for(const u of [-69,32])p.bolt(u,y,3.1)
    p.box(6,17,21,8,part,ink,1,1.1)
    p.bearing(17,45,14)
    for(let i=8;i<=27;i+=9)p.bolt(i,68,3.2)
  })
  a.block(x-74,-39,z+85,101,78,6,'hatched')
  for(const y of [30,-30])for(const dx of [-63,15])a.screw(x+dx,y,z+91,4)
  for(const dx of [-63,15])a.block(x+dx-6,-11,z+91,12,22,18,'hatched')
  a.block(x-71,-12,z+109,94,24,14)
  a.plane([x,-12,z+116],'front',()=>{
    for(let u=-62;u<=15;u+=11)p.circle(u,0,3.5,ink)
  })
  objective(a,x,z+43)
}

// Include every interior zero of the drive, even a reversal at a command
// knot. A quadratic position can have an extremum between sampled frames.
function cuts(q:Move){
  const times=[0]
  for(let i=0;i<4;i++){
    const a=q.knots[i],b=q.knots[i+1]
    if(a*b<0)times.push((i+a/(a-b))*q.h)
    times.push((i+1)*q.h)
  }
  return times
}
function read(p:Plate,title:string,value:string,column:-1|0|1,color=ink){
  const x=480+438*column,align=column===0?'center':column>0?'right':'left'
  p.value(title,x,33,muted,26,align,274)
  p.value(value,x,75,color,36,align,287)
}
function dot(p:Plate,x:number,y:number,color=accent,r=7){
  p.circle(x,y,r,color,paper,2)
}
function hour(p:Plate,t:number){
  read(p,'Clock',readable(t,3)+' s',0)
}
function position(d:DollyFrame){
  return d.kind==='marks'?d.now:d.q.at(d.time)
}
function wheelDetail(a:Axon,x:number,travel:number){
  const p=a.p,[wx,wy]=a.q(x-54,-49,72+31*p.explode)
  // Same wheel center and angle as the left front bearing on the truck.
  // The index stripe rolls backwards as the drive crosses zero.
  const cx=119,cy=187,r=21*a.s,k=r/Math.hypot(cx-wx,cy-wy)
  const end:Point=[wx+(cx-wx)*k,wy+(cy-wy)*k]
  p.line(cx,cy,...end,paper,4)
  p.line(cx,cy,...end,ink,1.5)
  p.circle(wx,wy,r,'transparent',accent,2)
  p.at(cx,cy,0,()=>{
    p.circle(0,0,85,paper,ink,2)
    p.c.clip()
    const contact=53+p.explode*31*63/18
    if(contact<85){
      p.box(-88,contact,176,44,paper,ink,0,2)
      p.hatch([[-88,contact+9],[88,contact+9],[88,contact+44],[-88,contact+44]],5,-1,ink,1)
      p.line(-88,contact+9,88,contact+9,ink,2)
    }
    p.bearing(0,-10,63,travel/18,true)
    p.arc(0,-10,58,0,tau,ink,.9)
    if(!p.reduced)for(let i=0;i<72;i++){
      p.at(0,-10,i*tau/72+travel/18,()=>{
        p.line(0,-60,0,-61,ink,1.1)
      })
    }
  })
}

function shutterDetail(p:Plate,d:Shutter){
  // A local ruler in millimeters. The time interval can vary two hundredfold,
  // so give the pair its own scale without shifting the track below.
  const left=1000*(d.before.x-d.z.x),right=1000*(d.after.x-d.z.x)
  const span=Math.max(.01,Math.abs(left),Math.abs(right))
  p.at(797,218,0,()=>{
    p.circle(0,0,106,paper,ink,2)
    p.value('From click',0,-64,ink,23)
    p.line(-91,0,91,0,ink,2)
    for(let i=-10;i<=10;i++)p.line(i*8.6,0,i*8.6,i%5?7:13,ink,i%5?1:2)
    const x=86*left/span,X=86*right/span
    p.line(x,-29,x,0,iris,3)
    p.circle(x,-29,7,paper,iris,3)
    p.line(X,0,X,29,mint,3)
    dot(p,X,29,mint,8)
    p.path([[-8,-16],[0,-1],[8,-16]],accent,1.5,part)
    p.value('±'+readable(span,4)+' mm',0,63,muted,24,'center',154)
  })
}

function targetDetail(p:Plate,position:number){
  const error=(position-2)*1000
  p.at(119,187,0,()=>{
    p.circle(0,0,85,paper,ink,2)
    p.value('Error',0,-52,ink,25)
    p.box(-30,-20,60,32,'#e0ede8')
    p.hatch([[-30,-20],[30,-20],[30,12],[-30,12]],7,-1.06,mint,.9)
    p.line(-75,12,75,12,ink,1.8)
    for(let i=-2;i<=2;i++)p.line(30*i,12,30*i,i===0?-1:3,ink,1.5)
    for(const x of [-30,30])p.line(x,12,x,-20,mint,2)
    if(Math.abs(error)<=25){
      const x=error*3
      p.line(x,-23,x,12,paper,6)
      p.line(x,-23,x,12,accent,3)
      p.path([[x-7,-30],[x,-16],[x+7,-30]],accent,1,part)
    }else{
      const s=Math.sign(error)
      p.path([[s*55,-17],[s*69,-9],[s*55,-1]],accent,2,part)
    }
    const offBand=transitionGap(Math.abs(position-2),.01,2)>0
    const value=offBand&&readable(Math.abs(error),2)==='10'?(error<0?'< −10':'> 10'):readable(error,2)
    p.value(value+' mm',0,42,accent,23,'center',132)
  })
}

function machine(p:Plate,d:DollyFrame,prior?:DollyFrame) {
  const {q,time}=d,z=position(d),e=p.explode
  const points=cuts(q).map(t=>q.at(t).x),offset=d.kind==='marks'?d.origin:0
  const earlier=prior?position(prior).x:0
  const low=Math.min(-.2,earlier,...points),high=Math.max(2.2,earlier,...points)
  const [from,to]=d.kind==='shutter'?[-305,58]:d.kind==='marks'?[-305,290]:[-112,290]
  const X=(x:number)=>from+(to-from)*(x-low)/(high-low)
  const a=new Axon(p,480,398+5*e,.93-.20*e,[0,0,0],13)
  const x=X(z.x),mark=(value:number)=>a.q(X(value),-64,-12)
  bed(a)
  if(d.kind==='command'){
    const g=X(2)
    // The bracket belongs to the fixed bed. The two strokes bound ±10 mm.
    a.block(g-9,-63,14,18,8,17,'study')
    a.plane([g,-63,24],'front',()=>p.bolt(0,0,4))
    for(const s of [1.99,2.01])a.line([X(s),-64,14],[X(s),-64,-12],mint,1.6)
    const target=mark(2)
    p.path([[target[0]-9,target[1]+18],target,[target[0]+9,target[1]+18]],mint,2,paper)
  }
  const body=truck(a,x,x-X(0))
  camera(a,x,body)
  if(d.kind==='shutter')shutterDetail(p,d)
  if(d.kind==='area')wheelDetail(a,x,x-X(0))
  if(d.kind==='command')targetDetail(p,z.x)
  const [left,top]=mark(low),[right,bottom]=mark(high)
  p.line(left,top,right,bottom,ink,2)
  const interval=[.5,1,2,5,10].find(u=>u*(right-left)/(high-low)>64)??10
  const minor=interval/10
  for(let i=Math.ceil((low+offset)/minor);i*minor<=high+offset+1e-10;i++){
    const [u,v]=mark(i*minor-offset),length=i%10===0?13:i%5===0?9:5
    p.line(u,v,u,v+length,ink,length===13?2:1)
    if(length===13)p.value(readable(i*minor),u,v+35,ink,26)
  }
  p.value('m',right+47,bottom+35,muted,26)
  if(d.kind==='marks'){
    read(p,'First mark',readable(d.start.x+offset,4)+' m',-1)
    read(p,'Pointer',readable(z.x+offset,4)+' m',0,accent)
    read(p,'Last mark',readable(d.end.x+offset,4)+' m',1)
    for(const value of [d.start.x,d.end.x])p.circle(...mark(value),6,paper,ink,2)
  }else if(d.kind==='shutter'){
    const dt=readable(d.h*1000)+' ms'
    read(p,'−'+dt,readable(d.before.x,5)+' m',-1,iris)
    read(p,'At '+readable(time,3)+' s',readable(z.x,5)+' m',0,accent)
    read(p,'+'+dt,readable(d.after.x,5)+' m',1,mint)
    for(const [xx,color] of [[d.before.x,iris],[d.after.x,mint]] as const){
      const [u,v]=mark(xx)
      p.line(u,v-22,u,v,color,3)
      if(color===iris)p.circle(u,v-22,6,paper,color,3)
      else dot(p,u,v-22,color)
    }
  }else if(d.kind==='area'){
    read(p,'Wheel travel',readable(z.distance,4)+' m',-1)
    read(p,'Pointer',readable(z.x,4)+' m',1,accent)
    const Xs=(s:number)=>354+252*s/q.T,Y=(v:number)=>54-v*34/Math.max(.2,q.peak)
    p.line(Xs(0),54,Xs(q.T),54,muted,1.4)
    p.path(q.knots.map((v,i)=>[Xs(i*q.h),Y(v)]),ink,3)
    p.value('v',332,54,ink,26)
    p.value('t',624,54,ink,26)
    dot(p,Xs(time),Y(z.velocity))
    for(const t of cuts(q)){
      if(t<=0||t>=q.T||t>time||Math.abs(q.at(t).velocity)>1e-12)continue
      const [u,v]=mark(q.at(t).x)
      p.line(u,v-20,u,v,ink,2.3)
      p.line(u-5,v-20,u+5,v-20,ink,2.3)
    }
  }else{
    read(p,'Target','2 m ± 10 mm',-1,mint)
    hour(p,time)
    read(p,'Pointer',readable(z.x,4)+' m',1,accent)
  }
  if(prior){
    const [u,v]=mark(earlier)
    p.ghost([[u-12,v-23],[u,v],[u+12,v-23],[u-12,v-23]])
  }
  const tip=mark(z.x),tab=a.q(x,-64,52+31*e)
  p.line(...tab,...tip,paper,5)
  p.line(...tab,...tip,accent,1.8,[6,5])
  p.path([[tip[0]-8,tip[1]-14],tip,[tip[0]+8,tip[1]-14]],accent,1.5,part)
  if(Math.abs(z.velocity)>.00001){
    const s=Math.sign(z.velocity)
    const u=x+s*84
    const L=a.q(u,-56,100+31*e),R=a.q(u+s*(40+46*Math.abs(z.velocity)),-56,100+31*e)
    p.line(...L,...R,paper,6)
    p.arrow(...L,...R,'motion',3.6)
  }
}


// The explanatory plates retain the same axis directions and clock cursor
// when comparing programs of different durations. A dashed path is the saved run.
const left=132,right=887,top=143,bottom=403
const timeScale=(duration:number)=>(s:number)=>left+(right-left)*s/duration
function vertical(values:number[],a=top,b=bottom){
  const hi=Math.max(...values),lo=Math.min(...values)
  const margin=Math.max(.000001,(hi-lo)*.08)
  const low=lo-(hi===lo?.5:margin),high=hi+(hi===lo?.5:margin)
  return (v:number)=>b-(b-a)*(v-low)/(high-low)
}
function grid(p:Plate,X:(n:number)=>number,Y:(n:number)=>number,ticks:number[],levels:number[],unit:string,label:string,spacing='s'){
  for(const v of levels){
    p.line(left,Y(v),right,Y(v),wash,2)
    p.value(readable(v,5),left-16,Y(v),muted,25,'right',98)
  }
  p.line(left,top,left,bottom,ink,2)
  p.line(left,bottom,right,bottom,ink,2)
  for(const t of ticks){
    p.line(X(t),top,X(t),bottom,muted,1,[3,8])
    p.line(X(t),bottom,X(t),bottom+9,ink,1.6)
    p.value(readable(t,4),X(t),bottom+35,ink,25,'center',125)
  }
  if(Y(0)>top&&Y(0)<bottom)p.line(left,Y(0),right,Y(0),ink,2)
  p.value(unit,left,top-23,muted,25,'left')
  p.value(label+'  /  '+spacing,(left+right)/2,492,ink,27)
}
function ticks(duration:number){return [0,1,2,3,4].map(i=>duration*i/4)}
function cursor(p:Plate,x:number,y:number){
  p.line(x,top,x,bottom,accent,1.8,[6,6])
  dot(p,x,y,part,9)
}
function positionChart(p:Plate,d:Marks,prior?:Marks) {
  const {q,time,origin}=d
  const T=Math.max(q.T,prior?.q.T??0),X=timeScale(T)
  const positions=(f:Marks)=>cuts(f.q).map(t=>f.q.at(t).x+f.origin)
  const levels=[...positions(d),...(prior?positions(prior):[])]
  const hi=Math.max(...levels),lo=Math.min(...levels),Y=vertical(levels)
  const start=d.start.x+origin,end=d.end.x+origin
  const curve=(f:Marks)=>Array.from({length:121},(_,i):Point=>{
    const t=f.q.T*(i/120)
    return [X(t),Y(f.q.at(t).x+f.origin)]
  })
  read(p,'Clock',readable(time,4)+' s',-1)
  read(p,'Pointer',readable(d.now.x+origin,4)+' m',0,accent)
  read(p,'Mean velocity',readable(d.avg,4)+' m/s',1,iris)
  p.box(X(d.a),top,X(d.b)-X(d.a),bottom-top,'#4b51850a')
  grid(p,X,Y,ticks(T),hi>lo?[lo,(hi+lo)/2,hi]:[lo],'Position  /  m','Time')
  if(prior)p.ghost(curve(prior))
  const A:Point=[X(d.a),Y(start)],B:Point=[X(d.b),Y(end)]
  p.path([A,[B[0],A[1]],B],iris,2,undefined,[5,6])
  p.path(curve(d),ink,4)
  p.line(...A,...B,iris,4,[13,7])
  p.circle(...A,8,paper,iris,4)
  p.circle(...B,8,paper,iris,4)
  cursor(p,X(time),Y(d.now.x+origin))
}

/** The local ordinate is measured from the shutter position. The unit on
 * this axis is mm so two very close frames can still be distinguished. */
function shutterChart(p:Plate,d:Shutter,prior?:Shutter) {
  const {q,time,h,before,after,z}=d
  const segment=(f:Shutter)=>Array.from({length:121},(_,i):Point=>{
    const dt=f.h*(i/60-1)
    const t=Math.min(f.q.T,Math.max(0,f.time+dt))
    return [dt*1000,1000*(f.q.at(t).x-f.z.x)]
  })
  const now=segment(d),was=prior?segment(prior):[]
  const span=Math.max(h,prior?.h??0)*1000
  const X=(t:number)=>left+(right-left)*(.5+.5*t/span)
  const D=Math.max(.00001,...[...now,...was].map(([,x])=>Math.abs(x)),Math.abs(z.velocity*span))
  const Y=vertical([-D,D])
  read(p,'Earlier',readable(d.left,5)+' m/s',-1,iris)
  read(p,'At the click',readable(z.velocity,5)+' m/s',0,accent)
  read(p,'Later',readable(d.right,5)+' m/s',1,mint)
  const signed=(n:number)=>n===0?'0':n>0?'+'+readable(n):readable(n)
  grid(p,X,Y,[-span,0,span],[-D,0,D],'From shutter  /  mm','Time from click','ms')
  const xy=([t,x]:Point):Point=>[X(t),Y(x)]
  if(was.length)p.ghost(was.map(xy))
  p.path(now.map(xy),ink,4)
  p.line(X(-span),Y(-span*z.velocity),X(span),Y(span*z.velocity),accent,2.2,[3,6])
  const A:Point=[X(-1000*h),Y(1000*(before.x-z.x))]
  const B:Point=[X(1000*h),Y(1000*(after.x-z.x))]
  const C:Point=[X(0),Y(0)]
  for(const [point,color] of [[A,iris],[B,mint]] as const){
    p.line(...point,...C,color,3,[14,7])
    p.circle(...point,8,paper,color,4)
  }
  if(h*1000<span*.76)p.value(signed(h*1000)+' ms',right,top-23,muted,24,'right')
  dot(p,...C,part,9)
}
function speedTrace(q:Move,X:(x:number)=>number,Y:(n:number)=>number){
  return q.knots.map((v,i):Point=>[X(q.h*i),Y(v)])
}
function areas(p:Plate,q:Move,X:(t:number)=>number,Y:(v:number)=>number,time:number) {
  const times=cuts(q)
  for(let i=1;i<times.length;i++){
    const a=times[i-1],b=Math.min(time,times[i])
    if(b<=a)break
    const u=q.at(a).velocity,v=q.at(b).velocity
    if(Math.abs(u)+Math.abs(v)<1e-12)continue
    const up=u+v>0
    const shape:Point[]=[[X(a),Y(0)],[X(a),Y(u)],[X(b),Y(v)],[X(b),Y(0)]]
    p.face(shape,up?'#e0ede8':'#f8e0d9',9,up?-.92:.92,1.4,up?mint:accent)
  }
}
function areaChart(p:Plate,d:Extract<DollyFrame,{kind:'area'}>,prior?:DollyFrame) {
  const {q,time,z}=d
  const T=Math.max(q.T,prior?.q.T??0),X=timeScale(T)
  const V=Math.max(.1,q.peak,prior?.q.peak??0),Y=vertical([-V,V])
  read(p,'Displacement',readable(z.x,4)+' m',-1)
  hour(p,time)
  read(p,'Wheel travel',readable(z.distance,4)+' m',1)
  grid(p,X,Y,ticks(T),[-V,0,V],'Velocity  /  m/s','Time')
  areas(p,q,X,Y,time)
  if(prior)p.ghost(speedTrace(prior.q,X,Y))
  p.path(speedTrace(q,X,Y),ink,4)
  for(const t of cuts(q)){
    const v=q.at(t).velocity
    p.circle(X(t),Y(v),6,paper,ink,2)
  }
  cursor(p,X(time),Y(z.velocity))
  p.value('Right '+readable(d.forward,4)+' m',48,492,mint,26,'left',280)
  p.value('Left '+readable(d.reverse,4)+' m',912,492,accent,26,'right',265)
}

function commandChart(p:Plate,d:Command,prior?:DollyFrame){
  const {q,time,limit,accel}=d,T=Math.max(q.T,prior?.q.T??0),X=timeScale(T)
  const comparison=(v:number,b:number)=>{
    const peak=readable(v,4),bound=readable(b,4),over=transitionGap(v,b)>0
    if(over&&peak===bound)return 'Over '+bound
    return peak+(over?' > ':' ≤ ')+bound
  }
  read(p,'Peak speed · m/s',comparison(q.peak,limit),-1,transitionGap(q.peak,limit)>0?accent:ink)
  read(p,'Stop',readable(q.end.x,4)+' m',0)
  read(p,'Peak ramp · m/s²',comparison(q.acceleration,accel),1,transitionGap(q.acceleration,accel)>0?accent:ink)
  const band=(center:number,bound:number,magnitude:number,axis:string)=>{
    const Y=(v:number)=>center-v*71/Math.max(bound,magnitude)
    p.box(left,Y(bound),right-left,Y(-bound)-Y(bound),'#00655c0c')
    for(const t of ticks(T))p.line(X(t),center-71,X(t),center+71,muted,1,[3,7])
    for(const k of [-1,1])p.line(left,Y(k*bound),right,Y(k*bound),mint,2.2,[12,6])
    p.line(left,center,right,center,ink,1.7)
    p.line(left,center-71,left,center+71,ink,1.8)
    p.value(axis,left-14,center,ink,25,'right',101)
    return Y
  }
  const V=band(187,limit,Math.max(q.peak,prior?.q.peak??0),'m/s')
  const A=band(355,accel,Math.max(q.acceleration,prior?.q.acceleration??0),'m/s²')
  areas(p,q,X,V,time)
  if(prior){
    p.ghost(speedTrace(prior.q,X,V))
    prior.q.slopes.forEach((v,i)=>p.ghost([[X(i*prior.q.h),A(v)],[X((i+1)*prior.q.h),A(v)]]))
  }
  const points=speedTrace(q,X,V)
  p.path(points,ink,4)
  points.forEach(([x,y],i)=>{
    const over=transitionGap(Math.abs(q.knots[i]),limit)>0
    p.circle(x,y,7,over?part:paper,over?accent:ink,3)
  })
  q.slopes.forEach((v,i)=>{
    const over=transitionGap(Math.abs(v),accel)>0,x=X(i*q.h),xx=X((i+1)*q.h)
    const color=over?accent:ink
    p.line(x,A(v),xx,A(v),color,4.5)
    for(const u of [x,xx])p.circle(u,A(v),5,paper,color,2.5)
  })
  const z=q.at(time)
  p.line(X(time),115,X(time),426,accent,1.8,[6,6])
  for(const y of [V(z.velocity),A(z.aLeft),A(z.aRight)])dot(p,X(time),y,part,7)
  for(const t of ticks(T))p.value(readable(t,4),X(t),451,muted,25,'center',130)
  p.value('Time  /  s',(left+right)/2,498,ink,27)
  p.line(668,498,721,498,mint,2.5,[12,6])
  p.text('Drive limits',735,498,mint,26,'left')
}

export function dollyPlate(p:Plate,d:DollyFrame,prior?:DollyFrame){
  if(!p.diagram)return machine(p,d,prior)
  switch(d.kind){
    case 'marks':return positionChart(p,d,prior?.kind==='marks'?prior:undefined)
    case 'shutter':return shutterChart(p,d,prior?.kind==='shutter'?prior:undefined)
    case 'area':return areaChart(p,d,prior)
    case 'command':return commandChart(p,d,prior)
  }
}
