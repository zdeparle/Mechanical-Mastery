import { beam } from '../../src/rail/model'
import {
  Axon, Burin, Lathe, add, chain, curve, graphite, ink, ivory, limit, mix, mul, paper, rectangle,
  sample, screw, shade, tau, type XY
} from './rail-engrave'

/** The foreground is a book illustration. Housing and seat details are
 * enlarged, as in the side view. The elastic curve uses the same model as
 * the lesson and continues tangent to the supports on the free overhang. */
export const table=new Axon([972,497],23.75)
// Two illustration units per millimetre across the 40 × 10 section.
export const halfWidth=40,depth=20
const level=-123,bottom=level-16
export function layOut(span:number){
  const head=-28
  const p=.5+head/span
  const model=beam(40,10,p)
  const sag=(x:number)=>{
    const u=.5+x/span
    const drop=u<0?model.slope(0)*u:u>1?model.slope(1)*(u-1):model.deflection(u)
    return drop*span/1000
  }
  const slope=(x:number)=>model.slope(limit(.5+x/span))/1000
  const point=(x:number,z:number,h:number):XY=>table.p(x,z,h-sag(x))
  const A=-span*.5,B=span*.5
  const ends=[A,B] as const
  const extension=Math.min(span*.17,101)
  return {head,point,sag,slope,A,B,ends,limit:B+extension}
}
export type Layout=ReturnType<typeof layOut>

/** Dry marks on the page under the mounting plate. The cast shadow
 * lengthens to the right. The upper silhouette gets its own ivory edge. */
export function footShadow(b:Burin,d:Layout){
  const P=table.top(bottom)
  b.c.save()
  for(const a of d.ends){
    let state=897255
    const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
    for(let i=0;i<23;i++){
      const x=a+70+i*1.74,offset=2+1.63*i
      b.c.globalAlpha=.68-.026*i
      for(let j=-109;j<103;j+=5+rand()*3.3){
        const z=j+offset
        if(rand()<(i/23)**.87*.84)continue
        const p=x+rand()*1.7
        b.edge(P(p,z),P(p,z+(23-i)*.32+rand()*5),.41+rand()*.54,ink)
      }
    }
    for(let i=0;i<641;i++){
      const x=a+71+rand()*56,z=rand()*248-130+Math.max(0,x-a-80)*.41
      const shade=limit((a+133-x)/62)*limit((135-Math.abs(z-20))/40)
      if(shade<.04)continue
      b.c.globalAlpha=.2+.72*shade
      b.mark(P(x,z),mix(.27,.69,rand())*Math.sqrt(shade),ink)
    }
    b.c.globalAlpha=.8
    for(let j=0;j<6;j++){
      const y=bottom-.5-j*.39
      b.cut(table.p(a-75+j*3,-109,y),table.p(a+73-j*1.4,-109,y),.76-j*.07,ink,.21,.29)
    }
  }
  b.c.restore()
}

function foot(b:Burin,a:number){
  const T=table
  const base=rectangle(T.top(bottom-.65),a-72,-111,146,215,5)
  b.fill(base,ink,2)
  b.block(T,a-75,-115,bottom,150,220,16,5)
  const top=T.top(level)
  const q=rectangle(top,a-71,-112,142,213,4)
  b.line(q,.63,graphite,true)
  b.line([top(a-68,-110),top(a+68,-110)],1.4,ivory)
  const front=rectangle(T.side(-115),a-70,bottom+1.6,140,12)
  b.fill(front,paper)
  for(let j=0;j<=41;j++){
    const x=a-68+j*3.36
    const P=T.side(-115)
    b.edge(P(x,bottom+2),P(x,level-2),j%4===0?1.25:1.06)
  }
  b.edge(T.p(a-69,-115,bottom+2),T.p(a+69,-115,bottom+2),.6)
  const toe=rectangle(top,a-57,-83,114,166,3)
  b.fill(toe,shade,.78)
  b.hatch(toe,T.z,2.51,.75)
  for(const s of [-1,1])screw(b,T.p(a+s*54,83,level),T.h,11.6,10.5,true)
}

function rib(b:Burin,a:number,z:number,sign:number){
  const S=table.side(z)
  const P=(u:number,v:number)=>S(a+sign*u,v)
  const ridge=chain(P,[[18,level],[18,-65],[25,-61],[31,-64],[41,-86],[54,-109],[63,level]])
  b.slab(ridge,mul(table.z,14),paper,1.46)
  const hollow=chain(P,[[23,level+3],[24,-71],[32,-91],[38,-106],[47,level+3]])
  b.fill(hollow,ink,.55)
  b.hatch(hollow,table.h,2.47,1.11,paper)
  b.line([P(25,-68),P(33,-87),P(45,-111),P(53,level+2)],.78)
  b.edge(P(20,level+1),P(20,-71),1.6,ivory)
  const flange=chain(P,[[25,-66],[29,-65],[40,-88],[53,-111],[61,level],[53,level]])
  b.stipple(flange,148,()=>.75,.46,graphite)
}

function standard(b:Burin,a:number,near:boolean,roller:boolean){
  const u=near?-79:53
  const T=table
  const P=(x:number,h:number)=>T.p(a+x,u,h)
  const pin=-44
  const external:XY[]=[
    P(-33,level),P(-26,level+11),P(-24,pin),
    ...curve(P,0,pin,24,Math.PI,0,42),P(26,level+11),P(33,level)
  ]
  rib(b,a,u+6,-1)
  b.slab(external,mul(T.z,26),paper,1.68)
  for(let k=1;k<21;k++){
    const th=Math.PI*k/21
    const v=P(24*Math.cos(th),pin+24*Math.sin(th))
    const light=th>1.88
    b.cut(add(v,T.z,3),add(v,T.z,24),light?.82:1.22,ink,.06,.08)
  }
  b.fill(external,paper,1.69)
  const cheek=[P(-21,level+2),P(-20,pin),...curve(P,0,pin,20,Math.PI,0,40),P(21,level+2)]
  b.line(cheek,.72)
  for(let i=-6;i<=6;i++){
    const x=i*3.07
    const y=pin+Math.sqrt(20**2-x*x)
    const highlight=limit(1-Math.abs(i+1)*.27)
    const w=.96+.5*(Math.abs(i)/6)**1.4-highlight*.44
    const cut=level+5+highlight**2*10.4
    b.cut(P(x,level+2.4),P(x,cut),w*.83)
    if(highlight)b.mark(P(x,cut+1.8),.46)
    b.cut(P(x,cut+3),P(x,pin-21.5),w,ink,.13,.08)
    b.cut(P(x,pin-20),P(x,y-1),w*.78)
    b.mark(P(x,pin-21),.46)
  }
  b.line([P(-25,level+1),P(-22,-59),P(-20,-46)],1.1,ivory)
  rib(b,a,u+4,1)
  const t=new Lathe(b,T.p(a,u,pin),T.out())
  t.tube(-1,4,18.5,'solid',paper,1.35)
  t.tube(4,8,16.2,'knurl',shade,1.12)
  t.ring(8,14,.76,ink)
  t.ring(8,12.7,.58,ink)
  if(roller){
    t.disk(8,10.7,ink,.74)
    t.ring(8,8.7,.79,paper)
    t.disk(8,6,shade,.74)
    t.socket(8,3.8)
  }else screw(b,t.at(8),T.out(),10.9,4.4)
}

function seat(b:Burin,a:number,roller:boolean){
  const T=table
  const axle=new Lathe(b,T.p(a,53,-44),T.out())
  axle.tube(0,106,10,'lined',shade)
  b.block(T,a-24,-53,level,48,106,58,2,'dusk')
  const cheek=T.end(a+24)
  const face=rectangle(cheek,-53,level,106,58)
  b.fill(face,shade,1.24)
  b.hatch(face,T.h,2.51,x=>.92+1.34*x)
  b.stipple(face,140,(x,y)=>x+y*.5,.55)
  b.hatch(rectangle(cheek,-53,level+48,106,10),T.z,2.44,.79)
  b.edge(cheek(-51,level+1),cheek(51,level+1),.81,ivory)
  if(roller){
    b.block(T,a-33,-39,-49,66,78,10,2,'dusk')
    for(const s of [-1,1]){
      const t=new Lathe(b,T.p(a+s*18,39,-31),T.out())
      t.tube(0,78,8,'lined',paper)
      t.ring(78,5,1.1)
      t.disk(78,2,ink,.6)
    }
  }else{
    const pivot=new Lathe(b,T.p(a,44,-44),T.out())
    pivot.tube(0,88,19,'satin',shade)
    b.block(T,a-18,-45,-44,36,90,21,1,'dusk')
  }
  b.block(T,a-34,-42,-23,68,84,22-depth,1,'clean')
  const crown=(x:number,z:number)=>T.p(a+x,z,-depth-Math.abs(x)/34)
  for(const x of [-34,34])b.fill([crown(0,-42),crown(0,42),crown(x,42),crown(x,-42)],shade,.74)
}

function beamSurface(b:Burin,d:Layout){
  const end=d.limit
  const line=(z:number,h:number)=>sample(104,t=>d.point(mix(-end,end,t),z,h))
  const fore=line(-halfWidth,0),back=line(halfWidth,0)
  const bottom=line(-halfWidth,-depth),floor=line(halfWidth,-depth)
  const web=[...fore,...bottom.slice().reverse()]
  const cap=[back[104],floor[104],bottom[104],fore[104]]
  const flange=[...back,...fore.slice().reverse()]
  b.fill(web,'#EB4824',1.84)
  b.fill(cap,'#DF411D',1.83)
  b.hatch(web,[.52,-.92],3.04,1.05,ink)
  b.hatch(cap,[.04,1],2.5,1.12)
  b.line(line(-halfWidth,-1.5),1.08,'#FFBE85')
  b.line(line(-halfWidth,-depth+1.3),.7,'#872915')
  b.line(bottom,1.95)
  b.fill(flange,'#FC5426',1.68)
  b.stipple(flange,Math.round(end*6.5),(_u,v)=>.62+.27*v,.4,'#B62C17')
  b.stipple(flange,Math.round(end*2.85),()=>.48,.45,'#FFBD7F')
  b.line(line(-halfWidth+5,.12),1.53,'#FFA064')
  b.line(line(-halfWidth+9,0),.64,'#FFE3BD')
  b.line(line(halfWidth-5,0),.61,'#D23717')
  b.edge(d.point(end-1.5,-halfWidth,-1.3),d.point(end-1.5,-halfWidth,-depth+1.5),1.07,'#FFCA90')
  b.line(fore,1.71)
  // A light contact shadow, limited to the top face. The running band
  // and its shadow share the same station. No holes in the moving rail.
  b.confine(flange,()=>{
    const P=(x:number,z:number)=>d.point(x,z,0)
    const plane=rectangle(P,d.head-133,-26,281,63,5)
    b.stipple(plane,2127,(u,v)=>limit(.84-2.8*(u-.54)**2-2.6*(v-.5)**2),.4,'#97230E')
    for(const x of [d.head-117,d.head+117]){
      const L=curve(P,x+4,4,18,0,tau)
      b.fill(L,'#A12D14',.64)
      b.hatch(L,[1,-.27],1.46,.78)
      b.edge(P(x,-9),P(x,9),3.8)
    }
  })
}

export function foundation(b:Burin,d:Layout){
  for(const x of d.ends){
    foot(b,x)
    standard(b,x,false,x===d.B)
    seat(b,x,x===d.B)
  }
  beamSurface(b,d)
  for(const x of d.ends){
    standard(b,x,true,x===d.B)
    for(const s of [-1,1])screw(b,table.p(x+s*54,-94,level),table.h,11.6,10.5,true)
  }
}
