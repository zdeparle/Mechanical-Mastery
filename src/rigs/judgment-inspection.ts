import { fmt } from './factory'
import { fitLimits } from './physics'
import { accent, ink, mint, muted, paper, part, Plate, tau, wash } from './plate'
import { carriage } from './judgment-carriage'
import type { Point, Values } from './types'
import type { toleranceStack } from './judgment'

type Limits=ReturnType<typeof fitLimits>
type Stack=ReturnType<typeof toleranceStack>
type State=Limits & {s:number,d:number,T:number,extent:number}
const bench={x:278,y:247,w:489,h:322}
const sign=(n:number,places=5)=>fmt(n,places).replace('-','−')
const length=(m:number,places=5)=>sign(m*1000,places)+' mm'
const inkGap=(g:number)=>g< -1e-12?accent:g>1e-12?mint:ink
const axis='#C8C4B9'

/** Left faces on the same datum. The right faces are separated
 * vertically in the detail, so a crossed pair depicts overlap of limits,
 * never penetration after assembly. A fixed scale spans the full thermal sweep.
 */
function comparator(p:Plate,point:Point,z:State,prior?:State){
  const g=z.nominal,base=prior?.nominal
  const x=731,y=228,r=146
  const scale=96/Math.max(.20,z.extent*1000,(prior?.extent??0)*1000)
  const tongue=x-g*1000*scale
  p.line(...point,x,y,paper,6)
  p.line(...point,x,y,ink,2)
  p.circle(...point,10,'transparent',accent,2.3)
  p.circle(x,y,r+6,paper,ink,2)
  p.circle(x,y,r,paper,ink,1.25)
  p.c.save()
  p.c.clip()
  p.c.translate(0,2*y)
  p.c.scale(1,-1)
  p.face([[x,y-43],[x,y-164],[x+160,y-164],[x+160,y-43]],wash,5,-1.17)
  p.face([[x-168,y+43],[tongue,y+43],[tongue,y+164],[x-168,y+164]],part,6,1.14)
  p.line(x,y-100,x,y+80,ink,2)
  p.line(tongue,y-80,tongue,y+86,accent,2.3)
  if(base!==undefined){
    const u=x-base*1000*scale
    p.ghost([[u,y-54],[u,y+104]])
  }
  if(g< -1e-12)p.box(x,y-41,tongue-x,82,'#EB482424')
  p.dim(tongue,y,x,y,'',inkGap(g))
  p.c.restore()
  p.circle(x,y,r,'transparent',ink,2.2)
}

function span(p:Plate,X:(v:number)=>number,y:number,a:number,b:number,center:number,color:string){
  p.line(X(a),y,X(b),y,color,6)
  for(const u of [X(a),X(b)])p.line(u,y-15,u,y+15,color,3)
  p.circle(X(center),y,7,paper,color,3)
}

function widthRanges(p:Plate,z:State,prior?:State){
  const S=z.opening*1000,D=z.width*1000
  const s=z.s*1000,d=z.d*1000
  // Follow the same scale for both physical widths. Do not fit each
  // interval independently: it would destroy the limit comparison.
  const A=39.2,B=40.6
  const X=(v:number)=>314+574*(v-A)/(B-A)
  const step=.2
  p.label('Permitted widths',28,35,ink,24,'left')
  p.value('mm',293,35,muted,24,'left')
  p.value(fmt(z.T,2)+' °C',924,35,ink,27,'right')
  for(let k=A;k<B+.001;k+=step){
    p.line(X(k),111,X(k),275,axis,1.25)
    p.value(k.toFixed(1),X(k),89,muted,20)
  }
  for(const [name,u,e,y,color] of [['Opening',S,s,152,ink],['Tongue',D,d,242,accent]] as const){
    p.text(name,30,y-19,color,25,'left')
    p.value(sign(u,4)+' ±'+sign(e,5),30,y+19,ink,23,'left',244)
    span(p,X,y,u-e,u+e,u,color)
  }
  p.line(28,304,929,304,ink,1.6)
  p.text('Full gap',30,383,ink,26,'left')
  p.value('mm',31,421,muted,23,'left')
  const R=Math.max(.2,Math.ceil(10*Math.max(z.extent,prior?.extent??0)*1000)/10)
  const G=(m:number)=>539+355*m*1000/R
  for(let i=-2;i<=2;i++){
    const v=i*R/2
    p.line(G(v/1000),350,G(v/1000),447,i?axis:ink,i?1.2:2)
    p.value(sign(v),G(v/1000),471,muted,22)
  }
  if(prior)p.ghost([[G(prior.min),429],[G(prior.max),429]])
  span(p,G,392,z.min,z.max,z.nominal,ink)
  p.circle(G(z.min),392,6,inkGap(z.min))
  p.circle(G(z.max),392,6,inkGap(z.max))
  p.text('Interference',361,333,accent,22)
  p.text('Clearance',716,333,mint,22)
}

export function drawFit(p:Plate,z:State,prior?:State){
  if(p.diagram)return widthRanges(p,z,prior)
  const {corner}=carriage(p,bench,{slot:z.opening*1000},{width:z.width*1000})
  comparator(p,corner,z,prior)
  p.label('Nominal pair',35,35,muted,24,'left')
  p.value(sign(z.T,2)+' °C',492,35,ink,29,'right')
  p.label('Right edges',731,35,ink,24)
  p.text('Opening',34,454,ink,24,'left')
  p.value(length(z.opening),232,454,ink,26,'left')
  p.text('Tongue',34,505,ink,24,'left')
  p.value(length(z.width),232,505,accent,26,'left')
  p.text('Left faces aligned',731,434,muted,23)
  p.value('Gap '+length(z.nominal),731,490,inkGap(z.nominal),28)
}

/** The instrument reading never follows the sweep of a hypothetical
 * drawing stack. The dial is an independent observation of one part.
 */
function clearanceGauge(p:Plate,v:Values,prior?:Values){
  const x=727,y=200,r=137
  const divider=(read:number)=>-tau*5/8+tau*.75*(read+.1)/.7
  p.at(x,y,0,()=>{
    p.box(-20,118,40,37,wash,ink,3,2)
    p.box(-24,149,48,11,paper,ink,2,2.4)
    p.box(-10,160,20,36,paper,ink,1,2)
    p.line(-6,161,-6,192,muted,1.2)
    p.circle(0,203+29*v.reading,6,ink,ink)
    p.box(-4,196,8,7+29*v.reading,wash,ink,0,1.7)
    p.circle(0,0,r+2,wash,ink,3)
    p.circle(0,0,r-5,paper,ink,1.4)
    p.circle(0,0,r-11,paper,ink,4.2)
    for(let i=-10;i<=60;i++){
      const theta=divider(i/100)
      if(!p.reduced||i%5===0)p.at(0,0,theta,()=>p.line(i%10===0?101:i%5===0?106:113,0,118,0,ink,i%10?1.3:2.8))
      if(i%10===0)p.value(sign(i/100),78*Math.cos(theta),78*Math.sin(theta),ink,20)
    }
    p.value('mm',0,85,muted,23)
    p.arc(0,0,121,divider(.1),divider(.45),mint,4)
    if(prior)p.at(0,0,divider(prior.reading),()=>p.ghost([[0,0],[117,0]]))
    p.at(0,0,divider(v.reading),()=>{
      p.face([[-25,-4],[19,-3],[114,0],[19,3],[-25,4]],part,0,0,1.4,accent)
    })
    p.circle(0,0,12,wash,ink,2)
    p.bolt(0,0,7)
  })
}

function chain(p:Plate,v:Values,z:Stack,prior?:Stack){
  // Nominal component dimensions in a vertically separated section.
  // The indicator in the production row sweeps the allowable extremes.
  const x=166,y=94,r=794,s=(r-x)*6/52,w=(r-x)*v.width/52
  p.dim(x,40,r,40,'52 ±'+fmt(v.frame,3)+' mm')
  for(const u of [x,r])p.line(u,28,u,182,muted,1.5,[7,6])
  for(const [u,d] of [[x,1],[r,-1]] as const){
    p.face([[u,y],[u+d*s,y],[u+d*s,y+52],[u,y+52]],wash,6,-1.16)
    p.dim(u,y+72,u+d*s,y+72,'')
    p.value('6 ±'+fmt(v.strip,3),u+d*s/2,y+101,ink,23)
  }
  p.box(x+s,y-13,w,79,'#F98564',ink,0,2.3)
  p.dim(x+s,166,x+s+w,166,fmt(v.width)+' ±'+fmt(v.tolerance,3)+' mm',accent)
  p.line(25,225,933,225,ink,1.4)
  const X=(q:number)=>271+(q+.35)*497
  p.box(X(.10),249,X(.45)-X(.10),171,'#D7EAE3')
  for(const a of [-.3,0,.1,.45,.8]){
    const limit=a===.1||a===.45
    p.line(X(a),249,X(a),420,limit?mint:axis,limit?2.3:1.25)
    p.value(a===.1?'0.10':sign(a),X(a),444,limit?mint:muted,21)
  }
  p.text('Drawing',31,294,ink,25,'left')
  p.text('Inspected',31,375,ink,25,'left')
  p.value('mm',907,444,muted,22)
  const U=(m:number)=>X(m*1000)
  if(prior){
    p.ghost([[U(prior.min),320],[U(prior.max),320]])
    p.ghost([[U(prior.lower),402],[U(prior.upper),402]])
  }
  span(p,U,294,z.min,z.max,z.sample,ink)
  span(p,U,375,z.lower,z.upper,z.corrected,accent)
  p.value('Reading '+sign(v.reading,3),30,501,ink,24,'left')
  p.value('Bias '+sign(v.bias,3),484,501,ink,24)
  p.value('Bound ±'+fmt(v.uncertainty,3),927,501,ink,24,'right')
}

export function drawStack(p:Plate,v:Values,z:Stack,t:number,prior?:Stack,base?:Values){
  if(p.diagram)return chain(p,v,z,prior)
  const k=2*t-1,strip=6-k*v.strip,slot=52+k*v.frame-2*strip
  carriage(p,bench,{slot,strip},{width:v.width-k*v.tolerance})
  clearanceGauge(p,v,base)
  p.label('Drawing limits',278,35,muted,24)
  p.label('Inspected slide',727,35,ink,24)
  p.text('Swept gap',278,447,muted,24)
  p.value(length(z.sample),278,494,inkGap(z.sample),30)
  p.text('Gauge reading',727,453,muted,24)
  p.value(sign(v.reading,3)+' mm',727,499,accent,30)
}
