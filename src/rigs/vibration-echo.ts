import { readable } from './format'
import { accent, gold, ink, iris, mint, muted, paper, part, tau, wash } from './plate'
import { head } from './vibration-drive'
import type { Color, Plate } from './plate'
import type { Point, Values } from './types'
import type { inputShape, toolheadResponse } from './vibration'

type Ring=ReturnType<typeof toolheadResponse>
type Step=ReturnType<typeof inputShape>
type ErrorTrace=(seconds:number)=>number // millimetres
type Print={time:number,span:number,error:ErrorTrace,prior?:ErrorTrace}
type SurfacePoint={x:number,y:number,offset:number}
const feed=100 // mm/s in the worked print example
const yaw=tau/60,elevation=14*tau/360
const scale=62,layer=.2
const rise=layer*scale*Math.cos(elevation)
const line=(points:Point[],dy:number)=>points.map(([x,y]):Point=>[x,y+dy])

/** A fixed macro lens for comparing releases under the same raking light.
 * The print direction is X. Positive model error points out of the face,
 * toward the operator. Profile and layer height use one physical scale.
 * The 6° yaw keeps increasing X visible even at the worst permitted slope.
 */
function sample(d:Print,seconds:number):SurfacePoint{
  const x=(seconds-d.span/2)*feed,y=d.error(seconds)
  return {
    x:486+scale*(Math.cos(yaw)*x+Math.sin(yaw)*y),
    y:232+scale*Math.sin(elevation)*(-Math.sin(yaw)*x+Math.cos(yaw)*y),
    offset:y
  }
}

function illumination(p:Plate,points:SurfacePoint[],length:number){
  const n=points.length-1
  const a=points[0].x,b=points[n].x
  const color=p.c.createLinearGradient(a,0,b,0)
  let horizon=-Infinity
  for(let i=0;i<=n;i++){
    const A=Math.max(0,i-1),B=Math.min(n,i+1)
    // Local surface normal and the horizon seen from the low side light.
    const slope=(points[B].offset-points[A].offset)*n/((B-A)*length)
    const normal=1/Math.hypot(1,slope)
    const depth=points[i].offset+.43*length*i/n
    horizon=Math.max(horizon,depth)
    const light=Math.exp(-11*(horizon-depth))
    const direct=Math.max(0,(slope+.43)*normal*.896)*light
    const rim=Math.max(0,(.56*slope+.827)*normal)**21*light
    const fill=Math.max(0,(-slope+.6)*normal*.85)
    const k=direct*111+rim*46
    const r=28+25*fill+k*1.05,g=30+29*fill+k,c=33+33*fill+k*.89
    const stop=Math.max(0,Math.min(1,(points[i].x-a)/(b-a)))
    color.addColorStop(stop,'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(c)+')')
  }
  return color
}

// Machined tip, through bore and wrench flats. The very end of the
// cone touches the current strand, including its lateral displacement.
function nozzle(p:Plate,x:number,y:number){
  p.at(x,y,0,()=>{
    p.box(-25,-105,50,42,wash,ink,2,1.9)
    for(let i=-101;i<-77;i+=5){
      p.line(-25,i,24,i+3,ink,1.4)
      p.line(-25,i+1,24,i+4,paper,1)
    }
    p.circle(0,-70,45,wash,ink,1.8,11)
    p.face([[-44,-68],[-14,-61],[-14,-38],[-44,-45]],wash,4.4,-1.13,1.7)
    p.face([[-14,-61],[32,-65],[32,-42],[-14,-38]],paper,0,0,1.9)
    p.face([[32,-65],[44,-73],[44,-50],[32,-42]],wash,3.6,1.3,1.8)
    p.face([[-32,-41],[-14,-38],[32,-42],[15,-2],[-15,-2]],paper,0,0,2)
    for(let i=0;i<5;i++)p.line(-29+i*3.8,-38,-14+i*1.8,-5,ink,1.2)
    p.line(26,-39,12,-7,muted,1.3)
    p.circle(0,-2,15,wash,ink,1.4,3.6)
    p.circle(0,-1,11.8,part,ink,1.2,2.5)
  })
}

/** The wall is a geometric illustration of repeated passes. No simulated
 * extrusion dynamics or measured surface finish are implied. Exported so
 * the cut-in and the full machine share the same wall, camera and light.
 */
export function printedWall(p:Plate,d:Print,showNozzle=true){
  const n=Math.round(4000*d.span)
  const rows=10,H=rise*rows
  const samples=Array.from({length:n+1},(_,i)=>sample(d,d.span*i/n))
  const outline=samples.map(({x,y}):Point=>[x,y])
  const start=outline[0],end=outline[n]
  const trace=sample(d,d.time)
  const corner:Point=[start[0]-23,start[1]-52]
  const rim:Point[]=[[corner[0]+27,corner[1]],[start[0]+24,start[1]-9],...line(outline.slice(10),-7)]
  const face:Point[]=[...outline,...line(outline,H).reverse()]
  p.shadow(480,232+H+1,431,25,.93)
  p.face([corner,start,[start[0],start[1]+H],[corner[0],corner[1]+H]],'#C7C4B9',0,0,1)
  p.face([corner,...rim,...outline.slice().reverse()],'#848986',0,0,1.4)
  p.path(rim,'#BABBB2',2)
  p.path(face,ink,1.25,illumination(p,samples,feed*d.span))
  for(let j=0;j<rows;j++){
    const z=j*rise
    const wall=line(outline,z)
    p.path([[corner[0],corner[1]+z],[start[0],start[1]+z]],'#514E47',1.4)
    p.path([[corner[0],corner[1]+z+2],[start[0],start[1]+z+2]],'#ECE6D6',1.8)
    p.alpha(.48,()=>p.path(wall,ink,2))
    p.alpha(.21,()=>p.path(line(wall,2.2),paper,1.6))
    if(!p.reduced){
      p.alpha(.19,()=>p.path(line(wall,rise-2.1),ink,2))
      p.alpha(.25,()=>p.path(line(wall,3.6),paper,.8))
    }
  }
  p.path([corner,start,...outline.slice(1)],ink,1.7)
  p.path(line(outline,H),ink,1.6)
  const k=Math.floor(n*d.time/d.span)
  p.path([...outline.slice(0,k+1),[trace.x,trace.y]],part,3.8)
  if(showNozzle)nozzle(p,trace.x,trace.y)
  return {trace,start,end}
}

function timeAxis(p:Plate,x:number,X:number,y:number,span:number){
  for(let i=0;i<=4;i++){
    const u=x+(X-x)*i/4
    p.line(u,y-5,u,y+3,ink,1.5)
    p.value(readable(span*i*250,2),u,y+25,ink,24)
  }
  p.value('ms',X+40,y+25,muted,24,'left')
}
function pathOf(d:Print,f:ErrorTrace,X:(seconds:number)=>number,Y:(mm:number)=>number){
  const n=Math.round(4000*d.span)
  return Array.from({length:n+1},(_,i):Point=>{
    const t=d.span*i/n
    return [X(t),Y(f(t))]
  })
}

function printView(p:Plate,d:Print,bound:number,comparison?:Point[]){
  const {trace}=printedWall(p,d)
  const X=(s:number)=>486+scale*Math.cos(yaw)*(s-d.span/2)*feed
  const Y=(value:number)=>438-value*48/bound
  const left=X(0),right=X(d.span)
  p.line(left,438,right,438,muted,1.45,[8,5])
  p.line(left,388,left,488,ink,1.8)
  for(const i of [-1,1]){
    p.line(left-6,Y(bound*i),left+6,Y(bound*i),muted,1.5)
    p.value(readable(bound*i),left-12,Y(bound*i),ink,24,'right')
  }
  p.value('mm',left-14,438,muted,24,'right')
  if(d.prior)p.ghost(pathOf(d,d.prior,X,Y))
  p.path(pathOf(d,d.error,X,Y),ink,2.8)
  if(comparison)p.path(comparison.map(([ms,u]):Point=>[X(ms/1000),Y(u)]),mint,3.2,undefined,[8,7])
  p.line(X(d.time),trace.y+rise*10+4,X(d.time),Y(trace.offset),accent,1.8,[5,5])
  p.circle(X(d.time),Y(trace.offset),7.6,part,paper,2)
  timeAxis(p,left,right,488,d.span)
}

function spring(p:Plate,x:number,end:number,y:number){
  const pts:Point[]=[[x,y],[x+18,y]]
  for(let k=0;k<16;k++)pts.push([x+18+(end-x-36)*(k+.5)/16,y+(k%2?17:-17)])
  pts.push([end-18,y],[end,y])
  p.path(pts,ink,3)
}

function damper(p:Plate,x:number,end:number,y:number){
  const piston=x+275
  p.line(x,y,piston,y,iris,3.6)
  p.line(piston,y-13,piston,y+13,iris,5)
  p.path([[481,y-19],[end-43,y-19],[end-43,y+19],[481,y+19]],ink,3.3)
  p.line(end-43,y,end,y,ink,3)
}
function freeDiagram(p:Plate,v:Values,q:Ring,d:Print,target?:Point[]){
  head(p,-1,'Mass',readable(v.mass,3)+' kg')
  head(p,0,'Damped period',readable(1000/q.fd,4)+' ms',accent)
  head(p,1,'Damping ratio',readable(v.damping,4))
  const center=242,x=center+q.x*1000*120,end=814
  p.line(72,274,451,274,ink,3)
  p.line(end,131,end,267,ink,3.5)
  for(let k=135;k<268;k+=13)p.line(end,k,end+15,k-9,muted,1.5)
  if(d.prior){
    const prior=center+d.prior(d.time)*120
    p.ghost([[prior,140],[prior,267]])
  }
  spring(p,x+68,end,174)
  damper(p,x+68,end,234)
  p.value('k = '+readable(v.stiffness,3)+' kN/m',614,124,ink,26)
  p.value('c = '+readable(2*q.decay*v.mass,3)+' N·s/m',617,283,iris,26)
  for(const u of [-39,39])p.circle(x+u,263,11,wash,ink,2)
  p.box(x-68,151,136,101,paper,ink,3,2.6)
  p.circle(x,201,31,wash,ink,2)
  for(let k=0;k<6;k++)p.at(x,201,k*tau/6,()=>{
    p.face([[-3,5],[-3,21],[4,26],[9,23],[4,9]],ink,0,0,.7)
  })
  p.circle(x,201,9,paper,ink,1.5)
  p.line(center,142,center,275,muted,1.6,[10,5,3,5])
  p.line(x,139,x,160,part,4.3)
  p.arrow(80,121,146,121,'motion',3.6)
  p.value('Toward operator',161,121,gold,23,'left')
  p.value('Offset enlarged',242,306,muted,23)
  const X=(s:number)=>105+734*s/d.span,Y=(mm:number)=>412-68*mm/.8
  p.line(X(0),Y(0),X(d.span),Y(0),muted,1.4,[6,6])
  p.line(X(0),Y(.8),X(0),Y(-.8),ink,2)
  for(const y of [.8,-.8])p.value(readable(y),89,Y(y),ink,24,'right')
  p.value('mm',89,Y(0),muted,24,'right')
  if(d.prior)p.ghost(pathOf(d,d.prior,X,Y))
  p.path(pathOf(d,d.error,X,Y),ink,3)
  if(target){
    p.path(target.map(([ms,y]):Point=>[X(ms/1000),Y(y)]),mint,3.1,undefined,[10,7])
    p.value('Simulated target',624,321,mint,23)
    p.line(454,321,491,321,mint,3.2,[8,6])
  }
  p.line(X(d.time),344,X(d.time),482,accent,1.6,[5,6])
  p.circle(X(d.time),Y(q.x*1000),7.4,part,paper,2.1)
  timeAxis(p,X(0),X(d.span),487,d.span)
}

export function freePlate(p:Plate,v:Values,q:Ring,d:Print,target?:Point[]){
  if(p.diagram)return freeDiagram(p,v,q,d,target)
  head(p,-1,'Print speed',feed+' mm/s')
  head(p,0,'Ridge spacing',readable(feed/q.fd,4)+' mm')
  head(p,1,'Position error',readable(1000*q.x,5)+' mm',accent)
  printView(p,d,.8,target)
}


function keyLine(p:Plate,x:number,y:number,text:string,color:Color){
  p.line(x,y,x+36,y,color,3.5,color===ink?[]:[10,6])
  p.value(text,x+49,y,color,24,'left')
}
function paired(p:Plate,v:Values,q:Step,d:Print,saved?:{q:Step,frequency:number}){
  head(p,-1,'First step',readable(100*q.first,3)+' %')
  head(p,0,'Split delay',readable(1000*q.delay,3)+' ms')
  head(p,1,'Free oscillation',readable(q.fd,4)+' Hz')
  const f=q.harmonic(v.frequency),prior=saved?.q.harmonic(saved.frequency)
  const A=Math.max(.025,f.amplitude*1000,(prior?.amplitude??0)*1000)
  const X=(t:number)=>118+507*t/d.span,Y=(u:number)=>216-u*154,Z=(u:number)=>405-u*66/A
  // Separate experiments. One ordinate is error relative to the final
  // step, the other is steady motion about the periodic equilibrium.
  for(const [zero,unit] of [[216,.4],[405,A]] as const){
    const extent=zero===216?.4*154:66
    p.line(X(0),zero-extent,X(0),zero+extent,ink,1.8)
    p.line(X(0),zero,X(d.span),zero,muted,1.4,[6,6])
    p.value('mm',98,zero,muted,23,'right')
    for(const i of [-1,1]){
      p.value(readable(i*unit,4),105,zero-i*extent,ink,23,'right',94)
    }
  }
  keyLine(p,118,122,'Head',ink)
  keyLine(p,335,122,'Command',mint)
  const h=-.4*q.second
  p.path([[X(0),Y(-.4)],[X(0),Y(h)],[X(q.delay),Y(h)],[X(q.delay),Y(0)],[X(d.span),Y(0)]],mint,3.6,undefined,[11,5])
  if(d.prior)p.ghost(pathOf(d,d.prior,X,Y))
  p.path(pathOf(d,d.error,X,Y),ink,3.1)
  p.line(X(d.time),Y(-.4),X(d.time),Y(.4),accent,1.6,[6,5])
  p.circle(X(d.time),Y(d.error(d.time)),7.6,part,paper,2.3)
  p.value('Corner test',924,150,ink,28,'right')
  p.value('Residual bound',924,205,muted,23,'right')
  p.value(readable(q.residual*1000,6)+' mm',924,247,accent,30,'right',268)
  p.line(41,302,922,302,muted,1)
  p.value('Periodic test',924,342,ink,28,'right')
  p.value('Steady amplitude',924,397,muted,23,'right')
  p.value(readable(f.amplitude*1000,5)+' mm',924,439,iris,30,'right',268)
  p.value(readable(v.force,3)+' N at '+readable(v.frequency,2)+' Hz',924,491,ink,23,'right',235)
  if(prior)p.ghost(pathOf(d,s=>1000*prior.at(s),X,Z))
  p.path(pathOf(d,s=>1000*f.at(s),X,Z),iris,3)
  p.line(X(d.time),Z(A),X(d.time),Z(-A),accent,1.6,[6,5])
  p.circle(X(d.time),Z(1000*f.at(d.time)),7.6,part,paper,2.3)
  timeAxis(p,X(0),X(d.span),487,d.span)
}
export function forcedPlate(p:Plate,v:Values,t:number,q:Step,saved?:{q:Step,frequency:number}){
  const d:Print={time:t*.1,span:.1,error:s=>1000*q.error(s),
    prior:saved&&(s=>1000*saved.q.error(s))}
  if(p.diagram)return paired(p,v,q,d,saved)
  head(p,-1,'Print speed',feed+' mm/s')
  head(p,0,'Command time',readable(80+q.delay*1000,3)+' ms')
  head(p,1,'Corner error',readable(d.error(d.time),5)+' mm',accent)
  printView(p,d,.4)
}
