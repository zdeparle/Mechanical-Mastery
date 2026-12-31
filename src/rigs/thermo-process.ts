import { fmt } from './factory'
import { readable } from './format'
import { transitionGap } from './physics'
import { accent, ink, iris, mint, muted, paper, part, wash, type Plate } from './plate'
import { apparatus } from './thermo-apparatus'
import type { Point, Values } from './types'

type Cylinder=ReturnType<typeof import('./thermo').cylinder>
type Process=ReturnType<typeof import('./thermo').gasProcess>
type Cycle=ReturnType<typeof import('./thermo').pistonCycle>
type Gas=Pick<Cylinder,'V'|'T'|'p'>

const pressure=(z:Gas)=>fmt(z.p/1000,2)+' kPa'
const temp=(z:Gas)=>fmt(z.T,2)+' K'
const amount=(z:Gas)=>fmt(z.V*1000,3)+' L'
const energy=(n:number)=>readable(n,2)+' J'
const gauge=(z:Cylinder)=>(z.gauge>=5?'+':'')+readable(z.gauge/1000,2)+' kPa'

function pressureScale(p:Plate,z:Cylinder,air:number,prior?:Cylinder){
  const lo=Math.max(z.p/1000,air,prior?prior.p/1000:0)
  const top=Math.max(125,Math.ceil(lo/25)*25)
  const Y=(v:number)=>391-v*239/top
  const y=Y(z.p/1000),ref=Y(air)
  p.value('Pressure · kPa',737,58,ink,28)
  p.line(612,130,612,391,ink,1.8)
  p.line(612,391,911,391,ink,1.8)
  for(const value of [0,top/2,top]){
    p.line(604,Y(value),612,Y(value),ink,1.5)
    p.value(fmt(value),593,Y(value),muted,24,'right')
    if(value>0)p.line(612,Y(value),912,Y(value),muted,1.1,[3,5])
  }
  const column=(x:number,y:number,color:string)=>{
    const corners:Point[]=[[x-37,y],[x+37,y],[x+37,391],[x-37,391]]
    p.face(corners,paper,0,0,2,color)
    p.hatch(corners,6.25,-1.14,color,1.4)
    p.line(x-37,y,x+37,y,color,3.4)
  }
  column(682,y,iris)
  column(855,ref,ink)
  p.line(716,y,778,y,iris,1.5)
  p.line(760,ref,820,ref,ink,1.5)
  if(Math.abs(y-ref)>9)p.arrow(769,ref,769,y,'load',3.4)
  else p.line(769,ref,769,y,accent,3)
  if(prior)p.ghost([[645,Y(prior.p/1000)],[719,Y(prior.p/1000)]])
  p.text('Gas',682,429,iris,25)
  p.text('Outside',855,429,ink,25)
  p.text('Gauge = gas − outside',753,494,accent,25)
}

function cylinderSection(p:Plate,z:Gas,start:number,maxLiters:number,prior?:Gas){
  const L=79,w=423,s=331/maxLiters
  const x=L+z.V*1000*s,y=190,h=141
  const edges=(top:number,bottom:number):Point[]=>[[L-13,top],[L+w,top],[L+w,bottom],[L-13,bottom]]
  p.face(edges(y-13,y),paper,6,-1.1,2.25)
  p.face(edges(y+h,y+h+13),paper,6,-1.1,2.25)
  p.face([[L-13,y],[L,y],[L,y+h],[L-13,y+h]],paper,5,-1.1,2.25)
  p.box(L+1,y+1,x-L-1,h-2,'#EFE7D5')
  p.box(x,y,24,h,part,ink,0,2.15)
  p.line(x+5,y,x+5,y+h,ink,1.5)
  p.line(x+19,y,x+19,y+h,ink,1.5)
  p.box(x+24,y+h/2-10,L+w-x-24,20,paper,ink,0,2)
  p.line(x+34,y+h/2,L+w,y+h/2,muted,1.2,[13,4,3,4])
  const x0=L+start*s
  if(Math.abs(x0-x)>1.5)p.line(x0,y,x0,y+h,muted,2,[8,5])
  if(prior){
    const xx=L+prior.V*1000*s
    p.ghost([[xx,y],[xx,y+h]])
  }
  p.line(L,y+h+21,L,410,muted,1.4)
  p.line(x,y+h+21,x,410,muted,1.4)
  p.dim(L,389,x,389,'',ink)
  p.value(amount(z),Math.max(134,(L+x)/2),431,ink,25)
  return {x,x0,y,h,L}
}

export function cylinderDrawing(p:Plate,v:Values,z:Cylinder,initial:Cylinder,prior?:Cylinder){
  if(p.diagram){
    const {x,y,h,L}=cylinderSection(p,z,initial.V*1000,2.4,prior)
    const a=L+35
    p.box(a-8,y-53,16,54,paper,ink,0,2.1)
    p.face([[a-17,y-60],[a+17,y-60],[a,y-39],[a-17,y-21],[a+17,y-21],[a,y-39]],v.valve?paper:ink,0,0,2.3)
    p.path([[L+7,y+8],[x-7,y+8],[x-7,y+h-8],[L+7,y+h-8],[L+7,y+8]],iris,2.1,undefined,[10,5])
    p.value((v.valve?'Regulated':'Sealed')+' · '+temp(z),274,58,ink,28)
    p.value(fmt(z.n,6)+' mol',307,132,iris,28)
    const delta=transitionGap(z.n,initial.n)
    if(delta>0)p.arrow(a,82,a,121,'motion',3.8)
    if(delta<0)p.arrow(a,121,a,82,'motion',3.8)
    p.value('Outside '+fmt(v.surroundings)+' kPa',269,494,ink,25)
    pressureScale(p,z,v.surroundings,prior)
    return
  }
  apparatus(p,z.V,{kind:'regulator',valve:v.valve,gauge:z.gauge/1000},{x:330,y:264,w:605,h:369})
  p.label(v.valve?'Pressure regulator':'Sealed charge',39,42,ink,26,'left')
  const rows=[
    ['Absolute',pressure(z),iris],
    ['Outside',fmt(v.surroundings)+' kPa',ink],
    ['Gauge',gauge(z),accent]
  ]
  rows.forEach(([title,val,color],i)=>{
    const y=89+i*137
    p.label(title,928,y,color,25,'right')
    p.value(val,928,y+44,ink,34,'right',269)
  })
  p.value(temp(z),42,492,ink,30,'left')
  p.value(amount(z),592,492,ink,30,'right')
  if(prior)p.value('Saved '+gauge(prior),927,492,muted,23,'right',296)
}

type PlotBox={left:number,right:number,top:number,bottom:number}
type PathView={
  path:Gas[]
  point:Gas
  t:number
  other?:Gas[]
  prior?:Gas
  loop?:boolean
}

/** Plot pressure above zero, preserving vertical legs and the ordering
 * of the volume samples. A full engine loop has its own enclosed area.
 * Intersections are graphical only. The ledger uses the analytical integral. */
function pathDrawing(p:Plate,box:PlotBox,d:PathView){
  const {left,right,top,bottom}=box
  const all=[...d.path,...(d.other??[]),...(d.prior?[d.prior]:[])]
  const volume=all.map(z=>z.V*1000),pressure=all.map(z=>z.p/1000)
  let low=Math.min(...volume),high=Math.max(...volume)
  if(high-low<.10){
    const mid=(low+high)/2
    low=mid-.10;high=mid+.10
  }
  const maximum=Math.ceil(Math.max(...pressure)*1.075/25)*25
  const x=(v:number)=>left+(right-left)*(v-low)/(high-low)
  const y=(k:number)=>bottom-(bottom-top)*k/maximum
  const pixel=(z:Gas):Point=>[x(z.V*1000),y(z.p/1000)]
  const path=d.path.map(pixel)
  const i=Math.floor((path.length-1)*d.t)
  const toHere=[...path.slice(0,i+1),pixel(d.point)]
  const [x0]=path[0],[xx,yy]=pixel(d.point)
  const area:Point[]=d.loop?path:[[x0,bottom],...toHere,[xx,bottom]]
  if(d.loop||Math.abs(x0-xx)>.01){
    p.path(area,wash,0,'#F3EBDD')
    p.hatch(area,6.25,-1.02,muted,1.08)
  }
  p.line(left,top-8,left,bottom,ink,1.9)
  p.line(left,bottom,right+5,bottom,ink,1.9)
  for(const f of [0,.5,1]){
    const Y=y(maximum*f)
    p.line(left-7,Y,left,Y,ink,1.5)
    if(f)p.line(left+1,Y,right,Y,muted,1,[3,6])
    p.value(fmt(maximum*f),left-13,Y,muted,23,'right')
  }
  for(const amount of [low,high]){
    const X=x(amount)
    p.line(X,bottom,X,bottom+8,ink,1.5)
    p.value(fmt(amount,3),X,bottom+33,muted,24)
  }
  p.value('Volume · L',(left+right)/2,bottom+33,ink,24)
  if(d.other){
    p.path(d.other.map(pixel),paper,5.5)
    p.path(d.other.map(pixel),mint,3.1,undefined,[11,7])
  }
  p.path(path,muted,1.7)
  if(d.loop){
    const q=(path.length-1)/4
    // The arrows follow the sampled order. Increasing volume is the
    // high-temperature stroke, even when net reservoir heat is zero.
    for(const center of [Math.round(q*1.46),Math.round(q*3.46)]){
      const a=path[center-1],b=path[center+1]
      p.at(...path[center],Math.atan2(b[1]-a[1],b[0]-a[0]),()=>{
        p.path([[-13,-6],[1,0],[-13,6]],ink,2.5,ink)
      })
    }
  }
  p.path(toHere,accent,3.6)
  p.circle(...path[0],5.4,paper,ink,2)
  if(d.prior)p.circle(...pixel(d.prior),10,paper,muted,2.5)
  p.line(xx,yy,xx,bottom,accent,1.7,[7,5])
  p.circle(xx,yy,7.2,part,ink,1.8)
}

export function processDrawing(p:Plate,v:Values,z:Process,t:number,samples:Process[],prior?:Process){
  const name=['Isothermal','Constant pressure','Reversible adiabatic'][v.process]
  if(p.diagram){
    const {x,x0,y,h,L}=cylinderSection(p,z,samples[0].V*1000,3,prior)
    p.text(name,252,47,ink,29)
    p.value(pressure(z),252,93,iris,28)
    p.arrow(x-Math.min(65,(x-L)*.76),y+h/2,x-2,y+h/2,'load',4.1)
    p.box(x-59,y+23,46,30,'#EFE7D5')
    p.value('pA',x-36,y+38,accent,25)
    if(Math.abs(x-x0)>1)p.arrow(x0,147,x,147,'motion',3.6)
    p.text('dV = A dx',253,493,ink,27)
    p.value('Pressure · kPa',748,58,ink,27)
    pathDrawing(p,{left:596,right:900,top:118,bottom:394},{path:samples,point:z,t,prior})
    p.text(z.W===0?'No volume change':z.W>0?'Work by gas':'Work on gas',748,493,accent,26)
    return
  }
  const {axis:a}=apparatus(p,z.V,{kind:'process',insulated:v.process===2},{x:480,y:266,w:833,h:311})
  const dy=36
  if(z.Q!==0){
    const u=-47-39*p.explode
    for(let i=-1;i<=1;i++){
      const [X,Y]=a.q(u+17*i,0,71)
      if(z.Q>0)p.arrow(X,Y-dy,X,Y,'load',3.4)
      else p.arrow(X,Y,X,Y-dy,'reaction',3.4)
    }
  }
  p.text(name,36,40,ink,30,'left')
  p.value(temp(z),924,40,accent,31,'right')
  p.value(pressure(z),36,491,ink,30,'left')
  p.value(amount(z),924,491,ink,30,'right')
  if(prior)p.value('Saved '+temp(prior),480,491,muted,26)
  else p.text(z.Q===0?'No heat transfer':z.Q>0?'Heat in':'Heat out',480,491,z.Q<0?mint:accent,26)
}

export function orderDrawing(p:Plate,v:Values,z:Process,t:number,samples:Process[],other:Process[],prior?:Process){
  const thermal=(t<=.5)!==Boolean(v.order)
  const stage=v.order?'Volume first':'Temperature first'
  if(p.diagram){
    p.text(stage,281,40,ink,29)
    p.value('Pressure · kPa',281,89,muted,24)
    const same=v.temperature===300||v.ratio===1
    pathDrawing(p,{left:112,right:463,top:133,bottom:393},{path:samples,point:z,t,other:same?undefined:other,prior})
    if(same)p.text('Both paths coincide',275,491,ink,24)
    else{
      p.path([[83,491],[127,491]],mint,3.5,undefined,[11,7])
      p.text(v.order?'Temperature first':'Volume first',152,491,mint,24,'left')
    }
    // Signed changes share one zero and one scale. Keep work and
    // stored energy separate for the learner's first-law calculation.
    const span=Math.max(20,...samples.flatMap(s=>[Math.abs(s.W),Math.abs(s.U)]),
      Math.abs(prior?.W??0),Math.abs(prior?.U??0))
    for(const [i,key,title,tone] of [[0,'U','Stored energy change',iris],[1,'W','Work by gas',accent]] as const){
      const x=737,y=78+i*157
      p.text(title,x,y,ink,26)
      p.value(energy(z[key]),x,y+44,tone,31)
      p.line(x-162,y+90,x+162,y+90,muted,1.5)
      const width=162*z[key]/span
      p.box(x+Math.min(0,width),y+71,Math.abs(width),15,tone)
      p.line(x,y+61,x,y+98,ink,2.2)
      p.value('−',x-181,y+80,muted,24)
      p.value('+',x+181,y+80,muted,24)
      if(prior){
        const saved=x+prior[key]*162/span
        p.line(saved,y+65,saved,y+97,ink,2.1,[5,4])
      }
    }
    p.text('Net heat into the gas',737,407,ink,26)
    p.value('Q = ΔU + W',737,466,ink,32)
    return
  }
  const held=thermal||v.ratio===1
  const {axis:a,L}=apparatus(p,z.V,{kind:'stop',held},{x:328,y:268,w:598,h:313})
  const wheel=a.q(L+56+42*p.explode,0,89+(held?0:17)+27*p.explode)
  p.leader(1,wheel,[555,87],held?'Clamped':'Released','left',161)
  p.text(stage,36,44,ink,29,'left')
  const status=thermal?(v.temperature===300?'Temperature unchanged':v.temperature>300?'Heating at fixed volume':'Cooling at fixed volume'):
    v.ratio===1?'Volume unchanged':v.ratio>1?'Isothermal expansion':'Isothermal compression'
  p.text(status,304,489,ink,28)
  for(const [i,title,value] of [[0,'Temperature',temp(z)],[1,'Volume',amount(z)],[2,'Absolute',pressure(z)]] as const){
    p.label(title,924,88+132*i,i===2?iris:muted,24,'right')
    p.value(value,924,134+132*i,ink,32,'right',274)
  }
  if(prior)p.value('Saved '+pressure(prior),924,490,muted,23,'right',302)
}

function cycleBalance(p:Plate,z:Cycle){
  const x=688
  const start=180,end=341
  p.text('Cycle totals so far',x,31,ink,25)
  p.text('From hot side',x,77,accent,24)
  p.value(energy(z.fromHot),x,114,ink,27)
  if(z.fromHot>0)p.arrow(x,135,x,start,'load',3.7)
  p.path([[552,start],[824,start],[824,end],[552,end],[552,start]],muted,2,undefined,[9,7])
  p.text('Energy change',x,212,ink,24)
  p.value('Gas '+energy(z.U),x,261,iris,24,'center',255)
  p.value('Store '+energy(z.store),x,308,ink,24,'center',255)
  if(z.W>0)p.arrow(824,261,922,261,'internal',3.7)
  else p.value('0 J',880,263,iris,22)
  p.text('Work',880,226,iris,23)
  if(z.toCold>0)p.arrow(x,end,x,405,'reaction',3.7)
  p.text('To cold side',x,435,mint,25)
  p.value(energy(z.toCold),x,483,ink,28)
}

export function cycleDrawing(p:Plate,v:Values,z:Cycle,t:number,path:Cycle[],phase:string,capacity:number,prior?:Cycle){
  if(p.diagram){
    p.value('Pressure · kPa',276,55,ink,29)
    pathDrawing(p,{left:108,right:456,top:118,bottom:386},{path,point:z,t,loop:true,prior})
    p.text('Area of the full cycle',276,486,ink,25)
    cycleBalance(p,z)
    return
  }
  apparatus(p,z.V,{kind:'cycle'},{x:328,y:228,w:586,h:247})
  p.text(phase,42,51,ink,30,'left',560)
  p.value(temp(z),48,409,ink,28,'left')
  p.value(amount(z),577,409,ink,28,'right')
  // Reference the storage level to the end of reheating. In this ideal
  // cycle the store starts charged, gives up heat, then recovers it on
  // cooling. Its final change is zero even at 100% recovery.
  const reserve=Math.max(0,capacity*v.recovery/100+z.store)
  p.box(46,449,535,16,paper,ink,1,1.6)
  p.box(46,449,535*reserve/capacity,16,iris)
  for(let i=0;i<=10;i++)p.line(46+53.5*i,465,46+53.5*i,i%5?471:476,ink,1.6)
  p.value('Store reserve  '+energy(reserve),314,504,iris,25)
  p.value(fmt(v.recovery)+'% recovery',786,55,ink,25)
  const values=[
    ['From hot',z.fromHot,accent],
    ['To cold',z.toCold,mint],
    ['Store change',z.store,iris]
  ] as const
  for(const [i,[name,value,color]] of values.entries()){
    const y=147+115*i
    p.label(name,786,y,color,25)
    p.value(energy(value),786,y+43,ink,31)
  }
  p.text(prior?'Saved hot input  '+energy(prior.fromHot):'Totals so far',786,503,muted,23,'center',308)
}
