import { accent, ink, iris, mint, muted, paper, part, type Plate, wash } from '../../src/rigs/plate'
import { cylinder, gasProcess, pistonCycle, twoLeg } from '../../src/rigs/thermo'
import type { Illustration } from '../storyboard'
import type { Point, Values } from '../../src/rigs/types'
import { mix, opacity, phase, smooth, value } from './pen'
import { sheet } from './film-bench'

const cool='#DDECE6',warm='#F8D6C8'
const fixed=(x:number,n=2)=>(Math.abs(x)<.5*10**(-n)?0:x).toFixed(n).replace('-','−')
const perCubicMetre=223/Math.sqrt(40000/Math.PI)*1e5
type Gas={V:number,p:number,T:number}

/** Cross-section at the same 100 cm² bore as the interactive apparatus.
 * The face is at the LEFT edge of the moving piston. Distances are actual
 * ratios in the common cylinder, apart from the break in its actuator rod.
 */
function chamber(p:Plate,z:Gas,style:'sealed'|'regulator'|'stop'|'moving'|'adiabatic'){
  const left=110,right=823,top=271,bottom=494,y=(top+bottom)/2
  const x=left+z.V*perCubicMetre
  p.box(left,top,x-left,bottom-top,z.T>300?warm:cool)
  p.face([[left-25,top-19],[right,top-19],[right,top],[left,top],[left,bottom],[right,bottom],[right,bottom+19],[left-25,bottom+19]],wash,7,-1.15,2.7)
  if(style==='adiabatic'){
    for(const h of [top-52,bottom+19])p.face([[left-30,h],[right,h],[right,h+33],[left-30,h+33]],paper,7,1.22,2.2)
  }
  if(style==='regulator'||style==='sealed'){
    p.box(left+46,201,33,70,paper,ink,0,2.4)
    p.box(left+47,266,31,9,paper)
    p.face([[left+34,195],[left+91,195],[left+34,236],[left+91,236]],style==='sealed'?ink:paper,0,0,2.5)
  }
  p.box(x,top,45,bottom-top,part,ink,0,3)
  for(const u of [x+9,x+26])for(const h of [top,bottom-19])p.box(u,h,8,19,wash,ink,0,1.6)
  p.box(x+45,y-16,right+29-x-45,32,paper,ink,0,2.6)
  p.line(x+46,y+8,right+22,y+8,muted,1.4)
  for(const u of [right+19,right+27])p.line(u-6,y+24,u+6,y-24,ink,2)
  p.line(left-40,y,right+53,y,muted,1.4,[16,6,4,6])
  if(style==='stop'){
    for(const h of [top+6,bottom-72]){
      p.face([[x+45,h],[x+97,h],[x+97,h+66],[x+45,h+66]],wash,6,1.15,2.5)
      p.bolt(x+69,h+34,12)
    }
  }
  return {x,y,left,top,bottom}
}

function reading(p:Plate,name:string,val:string,y:number,color=ink){
  p.text(name,919,y,muted,28,'left')
  p.value(val,919,y+46,color,35,'left')
}

export const gasCuts:Record<string,Illustration>={
  inventory(c,t,_rig,v){
    const p=sheet(c,'Sealed charge','How much gas is sealed inside?')
    const z=cylinder(v,0)
    const {x,left,top,bottom}=chamber(p,z,'sealed')
    p.path([[left+5,top+5],[x-5,top+5],[x-5,bottom-5],[left+5,bottom-5],[left+5,top+5]],iris,2.7,undefined,[13,7])
    // Each symbol stands for the same molar inventory, not one molecule.
    for(let i=0;i<10;i++){
      const dx=left+(x-left)*((i%5)+.5)/5,dy=top+56+111*Math.floor(i/5)
      p.circle(dx,dy,14,i<10*smooth(t,.02,.72)?iris:paper,iris,2.4)
    }
    reading(p,'Volume',fixed(z.V*1000)+' L',200)
    reading(p,'Temperature',value(z.T)+' K',334)
    reading(p,'Amount',fixed(z.n,3)+' mol',470,iris)
    p.value('Each mark   '+fixed(z.n/10,3)+' mol',473,587,iris,31)
  },
  reference(c,t,_rig,v){
    const p=sheet(c,'Gauge reference','Only the outside pressure changes')
    const P=mix(v.surroundings,80,smooth(t,.17,.77)),z=cylinder({...v,surroundings:P})
    const X=(kPa:number)=>129+kPa*8.25
    p.line(X(0),364,X(128),364,ink,3)
    for(let n=0;n<=125;n+=5){
      p.line(X(n),350,X(n),n%20?378:388,muted,n%20?1.6:2.8)
      if(!(n%20))p.value(String(n),X(n),417,muted,24)
    }
    p.line(X(P),259,X(P),345,mint,3.6)
    p.line(X(z.p/1000),215,X(z.p/1000),345,ink,3.6)
    p.dim(X(P),310,X(z.p/1000),310,'',accent)
    p.circle(X(P),364,10,mint,paper,2)
    p.circle(X(z.p/1000),364,10,ink,paper,2)
    p.value('Inside   '+fixed(z.p/1000)+' kPa',1210,188,ink,30,'right')
    p.value('Outside   '+fixed(P)+' kPa',78,235,mint,34,'left')
    p.line(487,259,X(P),259,mint,1.9)
    p.value('Absolute scale (kPa)',649,486,muted,26)
    p.value('Gauge   +'+fixed(z.gauge/1000)+' kPa',649,577,accent,43)
  },
  filling(c,t,_rig,v){
    const p=sheet(c,'Pressure regulator','Keep the gas at the same density')
    const u=smooth(t,.02,.83),z=cylinder(v,u)
    const {left,x,top,bottom}=chamber(p,z,'regulator')
    const initial=cylinder(v,0),start=left+initial.V*perCubicMetre
    p.line(start,top,start,bottom,muted,2.5,[9,7])
    if(u>0&&u<1)p.arrow(left+62,177,left+62,309,'motion',4)
    // Compare two equal spans of the final volume, not gas parcels.
    for(const [a,b] of [[left,start],[start,x]])if(b-a>120){
      p.value(fixed((b-a)/(x-left)*z.n,3)+' mol',(a+b)/2,350,iris,28)
      p.dim(a+2,437,b-2,437,'')
    }
    reading(p,'Volume',fixed(z.V*1000)+' L',196)
    reading(p,'Pressure',fixed(z.p/1000)+' kPa',330)
    reading(p,'Amount',fixed(z.n,3)+' mol',469,iris)
    p.value('Temperature   '+value(z.T)+' K',463,585,muted,31)
  },
  enthalpy(c,t){
    const p=sheet(c,'Control volume','Energy carried by an entering stream')
    const x=547,y=363,d=221,f=mix(167,658,smooth(t,.04,.78))
    p.box(x,201,557,315,cool)
    for(const Y of [y-78,y+62])p.face([[57,Y],[x,Y],[x,Y+16],[57,Y+16]],wash,6,-1.15,2.3)
    p.box(f,y-61,d,122,'#F7B59D',accent,0,2.2)
    p.value('u',f+d/2,y,ink,45)
    p.arrow(f-100,y,f-3,y,'load',5)
    p.value('p',f-59,y-33,accent,31)
    p.path([[x,201],[1104,201],[1104,516],[x,516],[x,201]],iris,3,undefined,[15,9])
    p.text('Inlet',88,226,muted,32,'left')
    p.text('Gas inside',1071,250,iris,31,'right')
    opacity(c,smooth(t,.54,.86),()=>p.value('h = u + p v',783,461,ink,40))
    p.text('Per unit mass, enthalpy includes internal energy and flow work.',640,588,muted,30)
  }
}

/** An exact pressure-area construction at one fixed scale. The filled
 * region is traced along the path, then back on the volume axis.
 */
function workPlot(p:Plate,low:number,high:number,maxP:number,l=160,r=815){
  const X=(v:number)=>l+(r-l)*(v-low)/(high-low)
  const Y=(pressure:number)=>522-305*pressure/maxP
  p.line(l,Y(maxP),l,Y(0),ink,2.6)
  p.line(l,Y(0),r,Y(0),ink,2.6)
  p.value('p (kPa)',l,181,muted,27,'left')
  p.value('V (L)',(l+r)/2,596,muted,26)
  for(const j of [0,.5,1]){
    const v=mix(low,high,j),P=j*maxP
    p.value(value(v*1e3),X(v),558,muted,26)
    p.value(value(P/1e3),l-17,Y(P),muted,25,'right')
    if(j)p.line(l,Y(P),r,Y(P),'#CCC9C1',1.3)
  }
  const point=(z:Gas):Point=>[X(z.V),Y(z.p)]
  const path=(at:(t:number)=>Gas,u:number)=>Array.from({length:101},(_,i)=>point(at(u*i/100)))
  return {X,Y,point,path}
}

export const strokeCuts:Record<string,Illustration>={
  strip(c,t,_rig,v){
    const p=sheet(c,'Boundary work','A short step sweeps out a thin volume')
    const first=gasProcess(v,.25),z=gasProcess(v,mix(.25,.29,smooth(t,.12,.74)))
    const {x,top,bottom,left,y}=chamber(p,z,'moving')
    const old=left+first.V*perCubicMetre
    p.box(old,top,x-old,bottom-top,'#E96B48')
    p.line(old,top-35,old,bottom+49,accent,2.5,[7,5])
    p.line(x,bottom,x,bottom+49,ink,2)
    for(const h of [y-64,y,y+64])p.arrow(x-106,h,x-4,h,'load',4)
    p.value('p',x-134,y-26,accent,33)
    p.dim(old,539,x,539,'',ink)
    p.value('dx',(x+old)/2,584,ink,32)
    p.value('A',x+21,top-63,ink,31)
    p.line(x+21,top-39,x+21,top-3,ink,1.8)
    p.value('F = p A',925,258,ink,39,'left')
    opacity(c,smooth(t,.13,.36),()=>p.value('δW = F dx',925,356,accent,39,'left'))
    opacity(c,smooth(t,.51,.74),()=>{
      p.value('dV = A dx',925,458,ink,39,'left')
      p.value('δW = p dV',925,568,accent,39,'left')
    })
  },
  logarithm(c,t,_rig,v){
    const p=sheet(c,'Isothermal expansion','Pressure falls in inverse proportion to volume')
    const at=(s:number)=>gasProcess(v,s),u=smooth(t,.05,.84),z=at(u)
    const {X,Y,path,point}=workPlot(p,at(0).V,at(1).V,120000)
    p.face([[X(at(0).V),Y(0)],...path(at,u),[X(z.V),Y(0)]],warm,0,0,0)
    for(let j=1;j<=10*u;j++){
      const point=at(j/10)
      p.line(X(point.V),Y(0),X(point.V),Y(point.p),accent,1.4)
    }
    p.path(path(at,1),ink,3.3)
    p.line(X(z.V),Y(0),...point(z),accent,3.5)
    p.circle(...point(z),9,part,ink,2)
    p.value('p V = n R T',884,250,ink,34,'left')
    p.value('W = n R T ln(V/V₀)',884,344,ink,31,'left')
    p.value(value(z.W,2)+' J',883,481,accent,49,'left')
  },
  insulated(c,t,_rig,v){
    const p=sheet(c,'Reversible adiabatic stroke','What pays for the work when no heat enters?')
    const u=smooth(t,.03,.86),z=gasProcess(v,u)
    const {x,y}=chamber(p,z,'adiabatic')
    p.arrow(x+65,y-69,x+142,y-69,'motion',4.4)
    reading(p,'Temperature',fixed(z.T,1)+' K',184)
    reading(p,'Energy change',fixed(z.U)+' J',322,iris)
    reading(p,'Work by gas',fixed(z.W)+' J',452,accent)
    p.value('Q = 0',438,593,ink,33)
  },
  vacuum(c,t){
    const p=sheet(c,'Separate experiment','The gas expands freely into a vacuum')
    const a=190,b=628,d=1066,top=270,bottom=510
    p.box(a-23,top-23,d-a+46,bottom-top+46,wash,ink,1,3)
    p.box(a,top,d-a,bottom-top,paper,ink,0,2.5)
    const released=.35
    // A partition vanishes into its wall pocket. The gas is represented
    // by deterministic specular tracers, with neither thermostat nor load.
    if(t<released)p.box(b-5,top-19,10,bottom-top+19,part,ink,1,2.3)
    const bounce=(x:number,r:number)=>r-Math.abs(((x%(2*r)+2*r)%(2*r))-r)
    for(let i=0;i<69;i++){
      const dx=1720*Math.cos(6.83*i),dy=917*Math.sin(4.72*i)
      const w=b-a-27,r=i*107.574+Math.cos(i)*33
      const u=bounce(r+Math.min(released,t)*dx,w)
      const sign=bounce(r+released*dx+.0001,w)>bounce(r+released*dx,w)?1:-1
      const x=t<=released?u:bounce(u+sign*dx*(t-released),d-a-20)
      const y=bounce(i*31.38+dy*t,bottom-top-20)
      p.circle(a+10+x,top+10+y,4.6,iris)
    }
    p.text('Rigid walls',a,198,ink,31,'left')
    opacity(c,1-smooth(t,.2,.36),()=>p.text('Initially empty',d,198,muted,31,'right'))
    opacity(c,smooth(t,.33,.60),()=>{
      p.value('Resisting pressure = 0',d,198,muted,27,'right')
      p.text('No piston or external load receives work.',640,591,ink,32)
    })
  }
}

/** Use the two actual legs at equal volumes. The signed difference is
 * work on the hot path minus work on the cool path, even on compression.
 */
function twoCurves(p:Plate,v:Values,t:number){
  const hot=(u:number)=>twoLeg({...v,order:0},.5+.5*u)
  const cold=(u:number)=>twoLeg({...v,order:1},.5*u)
  const start=hot(0).V,end=hot(1).V,reverse=start>end
  const {path,point}=workPlot(p,Math.min(start,end),Math.max(start,end),reverse?210000:180000)
  const a=hot(t),b=cold(t)
  p.face([...path(hot,t),...path(cold,t).reverse()],warm,7,-1.17,.65,accent)
  for(const [at,color] of [[hot,accent],[cold,mint]] as const){
    p.path(path(at,1),color,4)
    p.circle(...point(at(t)),8,paper,color,3)
  }
  p.line(...point(a),...point(b),ink,2.3)
  reading(p,'By gas at '+value(a.T)+' K',fixed(a.W)+' J',195,accent)
  reading(p,'By gas at '+value(b.T)+' K',fixed(b.W)+' J',327,mint)
  reading(p,'Difference',fixed(a.W-b.W)+' J',476,ink)
}

export const orderCuts:Record<string,Illustration>={
  fixedVolume(c,t,_rig,v){
    const p=sheet(c,'First leg','The stop carries force without moving')
    const u=smooth(t,.03,.82),z=twoLeg(v,.5*u)
    const {x,y}=chamber(p,z,'stop')
    for(let i=-1;i<=1;i++){
      p.arrow(x-z.p*.00095,y+68*i,x-3,y+68*i,'load',4.4)
    }
    for(let j=0;j<4;j++){
      const X=134+j*61
      const q=phase((t*3+j*.2)%1)
      opacity(c,Math.sin(Math.PI*q)*Math.min(1,(1-u)*5),()=>p.arrow(X,584-q*40,X,512-q*40,'load',4.5))
    }
    reading(p,'Temperature',fixed(z.T,1)+' K',198)
    reading(p,'Pressure',fixed(z.p/1000)+' kPa',331,accent)
    reading(p,'Volume',fixed(z.V*1000)+' L',464)
    p.value('dV = 0',597,581,ink,32)
    p.value('W = 0',992,581,iris,32)
  },
  replaceWork(c,t,_rig,v){
    const p=sheet(c,'Second leg','The temperature holds at 450 K')
    const u=smooth(t,.02,.85),start=twoLeg(v,.5),z=twoLeg(v,.5+.5*u)
    const {x,bottom}=chamber(p,z,'moving')
    const z0=110+start.V*perCubicMetre
    p.line(z0,239,z0,bottom+33,muted,2.1,[9,7])
    p.dim(z0,227,x,227,'')
    if(u>0&&u<1){
      p.arrow(216,569,216,440,'load',5)
      p.arrow(x+67,317,x+168,317,'internal',4.8)
    }
    reading(p,'Heat in',fixed(z.Q-start.Q)+' J',189,accent)
    reading(p,'Work out',fixed(z.W-start.W)+' J',318,iris)
    reading(p,'Energy change',fixed(z.U-start.U)+' J',449,ink)
    p.text('Values for this leg only',747,583,muted,29)
  },
  compare(c,t,_rig,v){
    const p=sheet(c,'Matched volumes','The hot gas pushes harder throughout expansion')
    twoCurves(p,v,smooth(t,.04,.81))
  },
  reverse(c,t,_rig,v){
    const p=sheet(c,'Compression','The extra area now means extra work on the gas')
    twoCurves(p,v,smooth(t,.04,.83))
  }
}

/** The dashed boundary includes the regenerator. The reserve has a
 * physical zero at the end of heating, whereas ΔU of the store has a
 * reference zero when charged, at the start of the modeled cycle.
 */
function regenerator(p:Plate,v:Values,u:number,heating:boolean){
  const q={...v,recovery:v.recovery/100}
  const z=pistonCycle(q,heating ? .25*u : .5+.25*u)
  const capacity=pistonCycle(q,.25).U*q.recovery
  const reserve=capacity+z.store
  const path=heating?accent:mint
  p.path([[377,193],[1226,193],[1226,517],[377,517],[377,193]],iris,2.8,undefined,[14,8])
  const source=heating?'Hot side':'Cold side'
  p.box(52,275,196,152,heating?warm:cool,ink,0,2.5)
  p.text(source,150,321,ink,32)
  p.value(value(heating?v.hot:v.cold)+' K',150,385,path,33)
  p.face([[469,258],[691,258],[691,446],[469,446]],wash,7,1.19,2.4)
  const f=(z.T-v.cold)/(v.hot-v.cold)
  const color='rgb('+[mix(221,248,f),mix(236,214,f),mix(230,200,f)].map(Math.round).join(',')+')'
  p.box(490,279,180,146,color,ink,0,2.5)
  p.text('Gas',580,320,ink,31)
  p.value(value(z.T,1)+' K',580,382,ink,32)
  p.text('Regenerator',1049,235,ink,31)
  p.box(934,279,230,139,paper,ink,0,2.4)
  for(let i=0;i<14;i++){
    const x=942+i*15.8
    p.box(x,285,10,127,wash,ink,1,1.4)
    p.box(x+1,411-125*reserve/capacity,8,125*reserve/capacity,iris)
  }
  p.value(fixed(Math.max(0,reserve))+' J',1049,466,iris,34)
  p.label('Reserve',1049,580,muted,27)
  p.value('Store change since start   '+fixed(z.store)+' J',64,580,iris,32,'left')
  const transfer=(left:number,right:number,flowRight:boolean,tone:string)=>{
    const a=flowRight?left:right,b=flowRight?right:left
    p.line(a,351,b,351,tone,3)
    const direction=flowRight?1:-1
    for(const k of [0,.42,.84]){
      const x=mix(a,b,(u*.91+k)%1)
      p.path([[x-14*direction,342],[x,351],[x-14*direction,360]],tone,4)
    }
  }
  transfer(272,442,heating,path)
  transfer(724,907,!heating,iris)
}

export const cycleCuts:Record<string,Illustration>={
  loop(c,t,_rig,v){
    const p=sheet(c,'Equal volumes','Compare pressure on the outward and return strokes')
    const q={...v,recovery:v.recovery/100}
    const hot=(u:number)=>pistonCycle(q,.25+.25*u),cold=(u:number)=>pistonCycle(q,1-.25*u)
    const {path,point}=workPlot(p,hot(0).V,hot(1).V,180000)
    const u=smooth(t,.02,.81)
    p.face([...path(hot,u),...path(cold,u).reverse()],warm,6,-1.16,.5,accent)
    for(const [curve,color] of [[hot,accent],[cold,mint]] as const){
      p.path(path(curve,1),color,4)
      p.circle(...point(curve(u)),9,color,paper,2)
    }
    for(const j of [0,1])p.line(...point(hot(j)),...point(cold(j)),ink,2.4)
    p.line(...point(hot(u)),...point(cold(u)),ink,3.5)
    reading(p,'Expansion',fixed(hot(u).p/1000)+' kPa',190,accent)
    reading(p,'Compression',fixed(cold(u).p/1000)+' kPa',333,mint)
    reading(p,'At volume',fixed(hot(u).V*1000)+' L',476)
  },
  charge(c,t,_rig,v){
    regenerator(sheet(c,'Cooling at fixed volume','Save heat before rejecting the rest'),v,smooth(t,.02,.89),false)
  },
  discharge(c,t,_rig,v){
    regenerator(sheet(c,'Next heating leg','Return the stored heat to the gas'),v,smooth(t,.02,.89),true)
  },
  entropy(c,t,_rig,v){
    const p=sheet(c,'Reservoir entropy','One side loses heat. The other gains it.')
    const e=mix(.8,1,smooth(t,.23,.84)),z=pistonCycle({...v,recovery:e})
    p.box(61,225,272,150,warm,ink,0,2.4)
    p.box(946,225,272,150,cool,ink,0,2.4)
    p.circle(640,300,92,paper,ink,3)
    p.spin(640,300,67,-1.3,2.96,'motion',4)
    p.text('Cycle',640,300,ink,32)
    p.text('Hot side',197,272,ink,31)
    p.value(v.hot+' K',197,330,accent,35)
    p.text('Cold side',1082,272,ink,31)
    p.value(v.cold+' K',1082,330,mint,35)
    p.arrow(347,297,528,297,'load',5)
    p.arrow(752,297,933,297,'reaction',5)
    p.arrow(640,405,640,475,'internal',5)
    p.value(fixed(z.heatIn,1)+' J',438,259,accent,29)
    p.value(fixed(z.heatOut,1)+' J',840,259,mint,29)
    p.value(fixed(z.work,1)+' J',743,452,iris,30)
    p.value(fixed(-z.heatIn/v.hot,4)+' J/K',197,433,accent,32)
    p.value('+'+fixed(z.heatOut/v.cold,4)+' J/K',1082,433,mint,32)
    p.line(57,522,1224,522,ink,1.5)
    p.value(fixed(100*e,1)+'% recovery',62,581,ink,33,'left')
    p.value('Total   '+fixed(z.generated,5)+' J/K',1219,581,ink,35,'right')
  }
}
