import { Axon, type P3 } from './axon'
import { accent, ink, paper, part, tau, wash, muted, type Plate } from './plate'
import type { Point } from './types'

/** Constant bore area of 10,000 mm² gives 100 mm travel per liter.
 * The moving boundary is the left face of the piston. The right-hand
 * drive is cropped at the illustrated shaft break. All dimensions in mm. */
const bore=Math.sqrt(10000/Math.PI),outer=bore+4
type Position={x:number,y:number,w:number,h:number}
type Head=
  |{kind:'regulator',valve:number,gauge:number}
  |{kind:'process',insulated:boolean}
  |{kind:'stop',held:boolean}
  |{kind:'cycle'}
const fit=(p:Plate,position:Position,length:number,head:Head)=>{
  const view=new Axon(p,0,0,1,[0,0,0],15),e=p.explode
  const points:Point[]=[]
  const bound=(x:number,X:number,y:number,Y:number,z:number,Z:number)=>{
    for(const a of [x,X])for(const b of [y,Y])for(const c of [z,Z])points.push(view.q(a,b,c))
  }
  bound(-48,length+62,-79,79,-119,2)
  bound(-26-39*e,length+25+42*e,-80,80,-80,80)
  bound(length+16,length+116,-34,34,-34,34)
  if(head.kind==='regulator'){
    bound(-146-39*e,-10,-58,58,-25,68)
    bound(-67-39*e,42-39*e,-26,27,68,221+38*e)
  }else{
    bound(-86-39*e,-16,-67,67,-67,67)
    if(head.kind==='stop')bound(length+21,length+160,-36,36,-33,132+27*e)
  }
  const x=points.map(q=>q[0]),y=points.map(q=>q[1])
  const l=Math.min(...x),r=Math.max(...x),top=Math.min(...y),bottom=Math.max(...y)
  const scale=Math.min(position.w/(r-l),position.h/(bottom-top))
  return new Axon(p,position.x-scale*(l+r)/2,position.y-scale*(top+bottom)/2,scale,[0,0,0],15)
}

/** Plinth and saddles. The plate screws stay in their own tapped holes
 * when the two end flanges are withdrawn on the cylinder axis. */
function bed(a:Axon,L:number){
  const p=a.p
  p.shadow(...a.q(L/2,0,-119),a.s*(L+154)*.59,a.s*55)
  a.block(-47,-77,-119,L+100,154,13,'hatched')
  for(const x of [-12,L+12]){
    a.block(x-30,-63,-106,60,126,11)
    for(const y of [49,-49])for(const d of [-1,1])a.screw(x+d*17,y,-95,6)
    a.block(x-13,-38,-95,26,76,33,'hatched')
    for(const d of [-1,1]){
      a.face([[x+13*d,-36,-95],[x+25*d,-36,-95],[x+13*d,-36,-72]],paper,4.6)
      a.face([[x+13*d,-32,-72],[x+13*d,-36,-72],[x+25*d,-36,-95],[x+25*d,-32,-95]],paper)
    }
  }

}

/** The pressure gauge is referenced to the surrounding air. Its
 * graduated range covers every permitted setting from −100 to 350 kPa. */
function gauge(a:Axon,x:number,reading:number){
  const p=a.p,e=p.explode,d=38*e,h=157+d
  a.tube([x,0,74],[x,0,93],12,'hatched')
  a.tube([x,0,93],[x,0,96],15)
  if(e)a.witness([x,0,96],[x,0,96+d])
  a.tube([x,0,96+d],[x,0,112+d],8)
  a.tube([x,21,h],[x,-10,h],54)
  a.tube([x,-10,h],[x,-17,h],56,'hatched')
  a.plane([x,-17,h],'front',()=>{
    const div=(v:number)=>.79*Math.PI+1.42*Math.PI*(v+100)/450
    for(const r of [53,49,47])p.circle(0,0,r,paper,ink,1.5)
    for(let i=-100;i<=350;i+=10)p.at(0,0,div(i),()=>{
      const R=i===0?31:i%50===0?35:40
      p.line(R,0,46,0,i===0?accent:ink,i%50===0?2.7:1.25)
    })
    p.arc(0,0,46,div(-100),div(350),ink,1.6)
    p.at(0,0,div(reading),()=>{
      p.face([[-11,-2.7],[41,0],[-11,2.7]],part,0,0,1.25)
    })
    p.circle(0,0,6,paper,ink,1.8)
    p.circle(0,0,2.7,ink)
    p.line(-23,22,-14,22,ink,2.3)
    p.line(14,22,23,22,ink,2.3)
    p.line(18.5,17.5,18.5,26.5,ink,2.3)
  })
}

function regulator(a:Axon,x:number,open:number){
  const y=x-63,dx=open?54:0,dy=open?0:-54
  a.tube([x-122,0,0],[x,0,0],10)
  for(const k of [x-115,x-95,x-36,x-13])a.tube([k,0,0],[k+8,0,0],15,'hatched')
  a.tube([y-24,0,0],[y+24,0,0],22,'plain')
  a.tube([y,0,15],[y,0,32],15,'hatched')
  a.tube([y,0,32],[y,0,47],7)
  a.tube([y,0,47],[y-dx,dy,47],7,'study')
  a.tube([y,0,39],[y,0,56],11,'plain')
  a.plane([y,0,56],'top',()=>a.p.bolt(0,0,8))
}

function thermalHead(a:Axon,x:number,insulated:boolean,store=false){
  const p=a.p
  a.tube([x-53,0,0],[x,0,0],49,'plain')
  if(insulated){
    a.tube([x-55,0,0],[x,0,0],67,'hatched')
    a.tube([x-57,0,0],[x-53,0,0],68)
  }else{
    for(let i=0;i<5;i++)a.tube([x-53+i*10.3,0,0],[x-49+i*10.3,0,0],64)
    if(store)for(let j=0;j<3;j++){
      const z=(j-1)*17
      a.tube([x-56,-60,z],[x,-60,z],5,'hatched')
    }
  }
  // Longitudinal fins and ribs are hardware only. No temperature or
  // local heat flux is inferred from the engraving.
  if(!p.reduced&&insulated)for(const k of [-1,1])a.tube([x-29+k*16,0,0],[x-25+k*16,0,0],68)
}

function wheel(a:Axon,x:number,z:number){
  const p=a.p
  a.tube([x,0,z-8],[x,0,z],31,'hatched')
  a.plane([x,0,z],'top',()=>{
    p.circle(0,0,29,paper,ink,1.5)
    p.circle(0,0,24,wash,ink,1.25)
    for(let i=0;i<5;i++)p.at(0,0,i*tau/5,()=>{
      p.box(0,-3,24,6,paper,ink,0,1.5)
    })
    p.bolt(0,0,11)
  })
}

/** A split screw clamp bears on the drive rod in the fixed-volume leg. */
function stop(a:Axon,x:number,held:boolean){
  const p=a.p,lift=held?0:17,e=27*p.explode
  a.tube([x-19,0,0],[x+19,0,0],33,'plain')
  a.tube([x-21,0,0],[x-16,0,0],35,'hatched')
  a.tube([x+16,0,0],[x+21,0,0],35,'hatched')
  a.plane([x+21,0,0],'right',()=>{
    p.circle(0,0,32,paper,ink,1.2)
    p.circle(0,0,20,wash,ink,1.8)
    p.circle(0,0,15,ink)
    p.line(0,-34,0,-15,ink,2.1)
    for(const k of [-1,1])p.bolt(k*26,0,4)
  })
  a.tube([x,0,29],[x,0,58],16,'hatched')
  a.tube([x,0,56],[x,0,85+lift],9)
  for(let h=59;h<84+lift;h+=4)a.line([x-8,-3,h],[x+6,-6,h+1.7],ink,1.4)
  if(e)a.witness([x,0,85+lift],[x,0,85+lift+e])
  wheel(a,x,89+lift+e)
}

function band(a:Axon,x:number,r:number,fill:string){
  const p=a.p
  a.plane([x,0,0],'right',()=>{
    p.circle(0,0,r,fill,ink,1.25/a.s)
  })
}

function tie(a:Axon,left:number,right:number,y:number,z:number){
  const p=a.p,d=23*p.explode
  const start=left-7+81*p.explode
  a.tube([start,y,z],[right,y,z],3.7,'plain',1.35)
  if(p.explode)a.witness([left+24,y,z],[start,y,z])
  a.tube([left-8-d,y,z],[left-1-d,y,z],7.1,'hatched',1.15)
  a.plane([right,y,z],'right',()=>p.circle(0,0,4,ink,ink,1))
  if(d)a.witness([right,y,z],[right+d,y,z])
  a.tube([right+d,y,z],[right+d+8,y,z],7,'hatched',1.2)
  a.plane([right+d+8,y,z],'right',()=>p.bolt(0,0,5.45))
}

/** Thin clear sleeve seen along the projected tangencies of a true
 * circular bore. The graduations stay fixed when the piston moves. */
function glass(a:Axon,L:number,travel:number,rear=false){
  const p=a.p,e=p.explode
  const angle=Math.atan2(-a.eye[1],a.eye[2])
  const surface=(x:number,q:number,r=outer):P3=>[x,Math.cos(q)*r,Math.sin(q)*r]
  const upper=angle,lower=angle+Math.PI
  const side=(r:number,x:number)=>[surface(0,upper,r),surface(x,upper,r),surface(x,lower,r),surface(0,lower,r)]
  if(rear){
    a.face(side(outer,L),'#FAF7EFC9',0,0,0)
    if(!e){
      const gas='#EFE7D5'
      a.face(side(bore,travel),gas,0,0,0)
      for(const x of [0,travel])a.plane([x,0,0],'right',()=>p.circle(0,0,bore,gas))
    }
    return
  }
  for(const x of [0,L])for(const r of [outer,bore])band(a,x,r,'transparent')
  for(const q of [upper,lower]){
    a.line(surface(0,q),surface(L,q),ink,1.75)
    a.line(surface(0,q,bore),surface(L,q,bore),muted,1)
  }
  if(!p.reduced){
    const q=upper+.49
    a.line(surface(0,q),surface(L,q),paper,4.1)
    a.line(surface(0,q+.15),surface(L,q+.15),muted,.95)
    a.line(surface(0,lower-.34),surface(L,lower-.34),ink,1)
    a.line(surface(0,lower-.48),surface(L,lower-.48),muted,.88)
    for(let i=0;i<4;i++){
      const edge=upper+.12+.095*i
      a.line(surface(0,edge),surface(L,edge),ink,i===0?1.2:.72)
    }
  }
  for(let x=0;x<L;x+=10){
    a.line(surface(x,lower-.62),surface(x,lower-(x%50===0?.91:.75)),ink,x%50===0?1.9:1.2)
  }
}

function plunger(a:Axon,end:number,x:number){
  const p=a.p
  a.tube([x,0,0],[x+21,0,0],bore,'study',1.75)
  for(const q of [3.3,8.6,16.9])a.tube([x+q,0,0],[x+q+1.6,0,0],bore,'dark',1.15)
  band(a,x+21,bore,part)
  band(a,x+21,bore-5,part)
  a.tube([x+21,0,0],[x+32,0,0],24)
  a.tube([x+32,0,0],[end,0,0],14)
  a.tube([x+32,0,0],[x+40,0,0],19,'hatched')
  if(!p.reduced)a.line([x+41,-14,0],[end-2,-14,0],ink,.91)
}

function rodBreak(a:Axon,end:number){
  const [x,y]=a.q(end-5,0,0),p=a.p
  const theta=Math.atan2(a.vertical[0],a.horizontal[0])
  p.at(x,y,theta,()=>{
    const s=a.s
    p.box(0,-17*s,17*s,34*s,paper)
    p.path([[0,-17*s],[0,-6*s],[-6*s,-3*s],[6*s,3*s],[0,6*s],[0,17*s]],ink,1.9)
  })
}

export function apparatus(p:Plate,V:number,head:Head,position:Position){
  const x=V*1e5,L=head.kind==='regulator'?308:head.kind==='cycle'?428:368
  const end=L+(head.kind==='stop'?154:112)
  const a=fit(p,position,L,head),e=p.explode,left=-24-39*e,right=L+24+42*e
  bed(a,L)
  if(head.kind==='regulator'){
    regulator(a,left,head.valve)
    gauge(a,left+12,head.gauge)
  }else thermalHead(a,left,head.kind==='process'&&head.insulated,head.kind==='cycle')
  a.tube([left,0,0],[left+24,0,0],80,'plain')
  band(a,left+24,75,paper)
  band(a,left+24,66,wash)
  if(e)a.witness([left+24,0,0],[0,0,0])
  for(const z of [-64,64])tie(a,left,right,26,z)
  glass(a,L,x,true)
  plunger(a,end,x)
  glass(a,L,x)
  if(e)a.witness([L,0,0],[right-24,0,0])
  a.tube([right-24,0,0],[right,0,0],80,'plain')
  band(a,right,76,paper)
  band(a,right,62,paper)
  for(let i=-2;i<=2;i++){
    const z=i*7
    a.plane([right,0,0],'right',()=>{
      p.box(-Math.sqrt(57**2-z*z),z-1.7,20,3.4,ink,ink,1,1)
    })
  }
  a.tube([right,0,0],[right+10,0,0],32,'hatched')
  a.tube([right+10,0,0],[end,0,0],14)
  if(head.kind==='stop'){
    stop(a,right+32,head.held)
    a.tube([right+53,0,0],[end,0,0],14)
  }
  rodBreak(a,end)
  for(const z of [-64,64])tie(a,left,right,-26,z)
  return {axis:a,L}
}
