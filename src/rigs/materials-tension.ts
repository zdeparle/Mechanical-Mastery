import { Axon } from './axon'
import { readable } from './format'
import { accent, ink, iris, muted, paper, part, wash } from './plate'
import type { Plate } from './plate'
import type { Point, Values } from './types'
import type { tensileCycle, tensileReadings } from './materials'

type Cycle=ReturnType<typeof tensileCycle>
type Readings=ReturnType<typeof tensileReadings>

export function reading(p:Plate,column:-1|0|1,title:string,value:string,color=ink){
  const side=column<0?'left':column>0?'right':'center',x=480+440*column
  p.value(title,x,33,muted,25,side,275)
  p.value(value,x,77,color,35,side,287)
}

// The two clamp screws follow the bores through the jaws above and below the
// strip. Separation is along the screws, perpendicular to the loading axis.
function jaw(a:Axon,x:number,half:number,front:boolean){
  const p=a.p,e=p.explode,y=(front?-1:1)*(half+22*e)
  const inner=y,out=y+(front?-35:35)
  a.block(x-36,Math.min(out,inner),-60,72,35,120,'hatched')
  if(!front){
    if(e)for(const h of [-47,47])a.plane([x,y,h],'front',()=>p.circle(0,0,7,ink))
    return
  }
  a.plane([x,out,0],'front',()=>{
    p.box(-31,-54,62,108,paper,ink,5,1.5)
    p.box(-23,-31,46,62,wash,ink,4,1.3)
    for(let i=-22;i<=23;i+=6){
      p.line(-17,i,17,i,ink,1.3)
      p.line(-17,i+1.6,17,i+1.6,muted,.6)
    }
  })
  for(const h of [-47,47]){
    const end=out-32*e
    if(e){
      a.plane([x,out,h],'front',()=>p.circle(0,0,7,ink))
      a.witness([x,out,h],[x,end,h])
      a.tube([x,out-4*e,h],[x,end,h],5.7,'hatched',1.4)
    }
    a.tube([x,end,h],[x,end-10,h],11.5,'hatched',1.6)
    a.plane([x,end-10,h],'front',()=>p.bolt(0,0,11))
  }
}

function head(a:Axon,x:number,side:number,advance=0){
  const p=a.p,fixed=side<0
  const hub=(u:number,v:number,r:number,finish:'plain'|'hatched'|'dark'='plain')=>
    a.tube([x+u*side,0,0],[x+v*side,0,0],r,finish)
  const b=x+side*151
  p.shadow(...a.q(b,0,-86),84,17,.7)
  a.block(b-36,-69,-86,72,138,11,'hatched')
  a.block(b-19,-50,-75,38,100,134)
  a.plane([b,-50,0],'front',()=>{
    p.box(-14,-53,28,118,wash,ink,5,1.5)
    for(const h of [-40,-22,38,53])p.bolt(0,h,5)
    p.box(-8,-10,16,36,paper,ink,5)
  })
  for(const i of [-28,28])a.screw(b+i,-55,-75,6.7)
  if(fixed){
    hub(131,113,24)
    hub(113,104,38,'hatched')
    hub(104,66,34)
    hub(66,58,38,'hatched')
    a.tube([x-86,0,32],[x-86,0,48],9,'hatched')
    a.tube([x-86,0,48],[x-86,0,51],10,'dark')
    // The annular sensing element lies in series with the left jaw.
    a.plane([x-85,-34,0],'front',()=>{
      p.box(-14,-11,28,22,paper,ink,3)
      p.line(-9,-5,8,-5,ink,1)
      p.line(-9,0,3,0,ink,1)
      p.circle(9,6,2,part)
    })
    hub(58,37,19)
  }else{
    hub(36+advance,49+advance,29,'hatched')
    hub(49+advance,131,19)
    if(!p.reduced)for(let i=52+advance;i<120;i+=6){
      a.line([x+i,-19,-3],[x+i+4,-18,8],ink,1.4)
      a.line([x+i+4,-18,8],[x+i+5,-1,18.5],ink,1.3)
    }
    hub(120,131,33,'hatched')
    hub(170,184,27,'hatched')
    hub(184,195,20)
    a.plane([x+195,0,0],'right',()=>p.bolt(0,0,14))
  }
}

interface Specimen {
  length:number
  delta:number
  area?:number
  maximum:number
  saved?:number
  loaded:boolean
}
function pullBench(p:Plate,d:Specimen){
  // Use one zoom for axial and transverse dimensions of the coupon. The
  // illustrative section is rectangular with a five-to-one aspect ratio.
  const k=510/(d.length+170)
  const L=-k*d.length/2,R=-L+k*d.delta
  const half=k*Math.sqrt((d.area??64)/5)/2,H=5*half
  const start=L-95,end=R+95
  const e=p.explode
  const a=new Axon(p,474,252,.984-.12*e,[0,0,0],12)
  head(a,start,-1)
  for(const x of [start,end])jaw(a,x,half,false)
  a.block(start-36,-half,-H,end-start+72,2*half,2*H)
  for(const x of [L,R]){
    a.line([x,-half,-H],[x,-half,H],accent,4)
    a.line([x,-half,H],[x,half,H],accent,3)
  }
  for(const x of [start,end])jaw(a,x,half,true)
  head(a,-L+95,1,k*d.delta)
  // A fixed zero line beside the moving witness. Their tiny separation
  // remains to scale here. The second ruler below resolves it in millimeters.
  const datum=-L
  for(const x of [.68*L,.68*datum]){
    p.shadow(...a.q(x+4,0,-86),38,9)
    a.block(x-24,-20,-86,48,40,6,'hatched')
    a.block(x-8,-7,-80,16,14,52-H)
    for(const dx of [-16,16])a.screw(x+dx,-11,-80,4)
  }
  a.block(L-16,-9,-H-28,datum-L+32,18,14)
  a.line([datum,-9,-H-28],[datum,-9,-H-14],ink,3)
  a.line([datum,-9,-H-14],[datum,9,-H-14],ink,3)
  for(const x of [L,datum]){
    a.line([x,-half,H+6],[x,-half,106],muted,1.45,[6,5])
  }
  p.dim(...a.q(L,-half,97),...a.q(datum,-half,97),'')
  const [cx,cy]=a.q(0,-half,97)
  p.value(readable(d.length,3)+' mm',cx,cy-26,ink,27)
  if(d.loaded){
    for(const [x,side] of [[start,-1],[end,1]] as const){
      p.arrow(...a.q(x+side*39,0,96),...a.q(x+side*136,0,96),'load',4.5)
    }
  }
  const [u,v]=a.q(datum,-9,-H-22)
  p.line(u,v+6,u,416,muted,1.4,[5,6])
  // Keep the lower scale fixed over the entire pull, including the return.
  const maximum=Math.max(d.maximum,d.saved??0)
  const X=(value:number)=>368+494*value/maximum
  p.line(41,416,914,416,muted,1)
  p.value('Extension',43,449,muted,25,'left')
  p.value(readable(d.delta,5)+' mm',43,494,accent,32,'left',266)
  p.line(X(0),466,X(maximum),466,ink,2.3)
  for(let i=0;i<=40;i++){
    const n=maximum*i/40
    p.line(X(n),466,X(n),466+(i%10?i%5?6:11:16),ink,i%10?1.3:2.2)
    if(i%10===0)p.value(readable(n,4),X(n),504,muted,24,'center',112)
  }
  if(d.saved!==undefined){
    const x=X(d.saved)
    p.ghost([[x-11,434],[x,464],[x+11,434],[x-11,434]])
  }
  p.line(X(0),466,X(d.delta),466,accent,4)
  const x=X(d.delta)
  p.path([[x-10,437],[x,463],[x+10,437]],accent,1.5,part)
}
function transverse(p:Plate,v:Values,F:number,z:Readings,prior?:Values){
  reading(p,-1,'Engineering stress',readable(z.stress/1e6,3)+' MPa')
  reading(p,0,'Strain',readable(100*z.strain,5)+' %',iris)
  reading(p,1,'Microstrain',readable(z.strain*1e6,2)+' µε')
  const h=Math.sqrt(v.area)*3.5
  const x=314,y=256
  const dx=176*v.gauge/250
  p.value('Original gauge',x,146,muted,25)
  p.box(113,y-h,402,2*h,paper,ink,0,3)
  p.line(85,y,548,y,muted,1.5,[16,6,4,6])
  for(const i of [-1,1]){
    const X=x+i*dx
    p.line(X,y-h,X,y+h,accent,3.5)
    p.line(X,y+h+7,X,367,muted,1.6)
    if(F)p.arrow(x+i*201,y,x+i*277,y,'load',4.5)
    if(prior){
      const was=x+i*176*prior.gauge/250
      p.ghost([[was,y-h-10],[was,y+h+10]])
    }
  }
  p.line(x,y-h-23,x,y+h+23,ink,2,[16,5,4,5])
  p.dim(x-dx,358,x+dx,358,'')
  p.value(readable(v.gauge,3)+' mm',x,394,ink,28)
  p.value('Pull  '+readable(F,3)+' N',x,474,accent,29)
  // In this enlarged end view the original rectangular area scales with A₀.
  const Y=277,H=Math.sqrt(v.area)*8.2,w=H/5
  const cut=new Axon(p,755,Y,1,[0,0,0],13)
  p.path([[x,y-h-17],[572,153],cut.q(-68,0,H)],muted,1.5)
  p.value('Cut',753,119,muted,25)
  cut.block(-103,-w,-H,103,2*w,2*H)
  cut.face([[0,-w,-H],[0,w,-H],[0,w,H],[0,-w,H]],paper,5,-1,2.3)
  const count=H<50?1:2
  if(F)for(let i=-count;i<=count;i++)p.arrow(...cut.q(0,0,i*H*.82/count),...cut.q(123,0,i*H*.82/count),'internal',2.9)
  p.value(readable(v.area,3)+' mm²',753,430,iris,29)
  p.text('Original area',753,474,ink,26)
}

export function couponPlate(p:Plate,v:Values,t:number,z:Readings,prior?:Values){
  const F=v.force*1000*t
  if(p.diagram)return transverse(p,v,F,z,prior)
  reading(p,-1,'Load cell',readable(F,3)+' N')
  reading(p,0,'Mark spacing',readable(v.gauge+v.extension*t,4)+' mm',accent)
  reading(p,1,'Original area',readable(v.area,3)+' mm²')
  pullBench(p,{length:v.gauge,delta:v.extension*t,area:v.area,loaded:t>0,maximum:.6,saved:prior?t*prior.extension:undefined})
}


type SavedPull={v:Values;z:Cycle}
export function cyclePlate(p:Plate,v:Values,z:Cycle,prior?:SavedPull){
  const state=z.loading?'Loading':z.stress?'Unloading':'Released'
  reading(p,-1,'Stress',readable(z.stress/1e6,3)+' MPa',accent)
  reading(p,0,state,readable(z.strain*100,5)+' %',iris)
  if(!p.diagram){
    reading(p,1,'Mark spacing',readable(v.length*(1+z.strain),5)+' mm')
    const reach=Math.max(v.peak*v.length,prior?prior.v.peak*prior.v.length:0)/100
    const maximum=[.01,.02,.05,.1,.2,.25,.5,.8,1,1.2,1.6,2,2.4].find(h=>h>=reach)??reach
    return pullBench(p,{length:v.length,delta:v.length*z.strain,loaded:z.stress>0,
      maximum,saved:prior?prior.z.strain*prior.v.length:undefined})
  }
  reading(p,1,'Elastic slope',readable(v.modulus,4)+' GPa')
  const Xmax=Math.max(v.peak,prior?.v.peak??0)
  const Ymax=Math.max(z.maxStress,prior?.z.maxStress??0)
  const X=(strain:number)=>140+714*strain*100/Xmax
  const Y=(stress:number)=>392-228*stress/Ymax
  const loading=(r:Cycle,peak:number)=>{
    const final=r.loading?r.strain:peak/100
    const line:Point[]=[[X(0),Y(0)]]
    if(final>r.threshold)line.push([X(r.threshold),Y(r.maxStress)])
    line.push([X(final),Y(r.loading?r.stress:r.maxStress)])
    return line
  }
  p.value('Stress  /  MPa',X(0),126,muted,24,'left')
  p.path([[X(0),153],[X(0),Y(0)],[883,Y(0)]],ink,2)
  for(const f of [0,.5,1]){
    p.value(readable(f*Ymax/1e6,3),X(0)-14,Y(f*Ymax),muted,25,'right',104)
    if(f>0)p.line(X(0),Y(f*Ymax),X(Xmax/100),Y(f*Ymax),muted,1,[3,8])
  }
  for(let i=0;i<=4;i++){
    const at=Xmax*i/4,u=X(at/100)
    p.line(u,Y(0),u,404,ink,1.6)
    p.value(readable(at,5),u,426,muted,25,'center',136)
  }
  if(prior){
    p.ghost(loading(prior.z,prior.v.peak))
    if(!prior.z.loading)p.ghost([[X(prior.v.peak/100),Y(prior.z.maxStress)],[X(prior.z.strain),Y(prior.z.stress)]])
  }
  // Reveal only the traversed return path. The intercept remains a prediction
  // until the grip has reached zero force.
  p.path(loading(z,v.peak),ink,4.5)
  if(!z.loading){
    p.line(X(v.peak/100),Y(z.maxStress),X(z.strain),Y(z.stress),paper,7)
    p.line(X(v.peak/100),Y(z.maxStress),X(z.strain),Y(z.stress),iris,4.5,[14,7])
  }
  p.line(X(z.strain),Y(0),X(z.strain),Y(z.stress),accent,2,[6,5])
  p.circle(X(z.strain),Y(z.stress),9,part,paper,2)
  p.value('Strain  /  %',492,493,ink,26)
  p.line(47,493,100,493,ink,4.5)
  p.text('Pull',119,493,ink,26,'left')
  p.line(714,493,767,493,iris,4.5,[14,7])
  p.text('Return',783,493,iris,26,'left')
}
