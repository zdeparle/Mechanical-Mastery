import { add, blend, graphite, ink, ivory, limit, mix, paper, rectangle, shade, tau, type XY } from './rail-engrave'
import { around, bearing, origin, spacing, type RoadPen } from './roadster-pen'
import { floorY, front, rear, rim, tyre } from './roadster-profile'

const radius=85.2
const jet='#0E0F0D'
const spokeCount=36

/** The two hub flanges carry eighteen spokes apiece. Each lace advances
 * three flange pitches. The near and far sets cross at different depths. */
function lace(b:RoadPen,p:XY,leading:boolean){
  for(let i=0;i<spokeCount;i++){
    if((i%4<2)!==leading)continue
    const outer=i*tau/spokeCount+.046
    const turn=(leading?3:-3)*tau/(spokeCount/2)
    const near=i%2===1
    const inner=outer+turn
    const root=around(p,p===front?(near?39:34):(near?29:26),inner)
    const socket=around(p,radius+.64,outer)
    if(leading){
      b.edge(root,socket,near?1.88:1.57,paper)
    }
    b.edge(root,socket,near?1.53:1.21,near?jet:graphite)
    const highlight=add(root,[.27,-.27])
    b.tip(blend(highlight,socket,.07),blend(highlight,socket,.94),near?.32:.25,ivory)
    b.at(socket,bearing(socket,root),()=>{
      b.fill([[0,-1.93],[3.2,-1.37],[4.86,-.76],[4.86,.76],[3.2,1.37],[0,1.93]],paper,.68)
      b.edge([.47,1],[3.38,.53],.62)
      b.edge([1.9,-1.45],[1.9,1.45],.61)
    })
  }
}

function wireRim(b:RoadPen,p:XY){
  const dice=spacing(p[0]+579)
  b.arc(p,rim-1.65,0,tau,14.65,ink)
  b.arc(p,rim-1.48,0,tau,12.17,paper)
  b.arc(p,radius+2.2,0,tau,.73)
  b.arc(p,radius+3.65,-2.66,1.19,.57)
  b.arc(p,radius+4.58,1.04,3.78,.74)
  b.arc(p,rim+1.47,0,tau,1.51)
  b.arc(p,rim+3.2,0,tau,.58)
  for(let i=0;i<260;i++){
    const a=tau*i/260
    const k=limit(.61+.28*Math.cos(a+.74))
    const finish=mix(94.66,89.84,k*dice()**.57)
    b.cut(around(p,finish,a-.006),around(p,94.91,a+.006),.43+dice()*.28)
    if(i%4===0)b.mark(around(p,90.53,a),.31,ink)
  }
  for(const a of [-3.05,-2.22,-1.02,.31,1,1.91]){
    b.arc(p,rim-2.79,a,a+.45,1.14,ivory)
    b.arc(p,rim-1.02,a,a+.36,.34,graphite)
  }
  // Valve stem and its backing nut seat at a gap between two nipples.
  b.at(p,Math.PI+.046+tau/72,()=>{
    b.fill(rectangle(origin,82.26,-2.21,3.05,4.42,.4),paper,.72)
    b.fill(rectangle(origin,76.8,-1.31,5.82,2.62,.4),paper,.68)
    b.fill(rectangle(origin,75.13,-1.73,3.2,3.46,.65),ink,.51)
  })
}

function tread(b:RoadPen,p:XY){
  const n=64,da=tau/n,rand=spacing(p[0]+272)
  const Q=(r:number,t:number)=>around(p,r,t)
  // Sidewall and bead. A line of reflected light travels through the
  // stipple between the rolled edge of the rim and the taller tread.
  b.arc(p,(tyre+98)/2,0,tau,tyre-98,jet)
  b.arc(p,107.15,0,tau,15.47,paper)
  b.arc(p,100.32,0,tau,.78,ink)
  b.arc(p,101.22,0,tau,.53,graphite)
  for(let i=0;i<440;i++){
    const a=tau*i/440
    const flat=limit(.65+.22*Math.sin(a-.4))
    const v=rand()
    const t=a+.005*v
    b.tip(Q(114.4,a),Q(105.65-4.3*flat*v,t+.021),mix(.79,1.17,v))
    b.tip(Q(101.42,a),Q(103.5+flat*2.6*v,t+.011),.69)
    b.mark(Q(104.21+2.4*rand(),t),.29+.12*rand())
    if(rand()<.67)b.mark(Q(106.77+5.48*rand(),a-.004),.34)
  }
  for(let i=0;i<94;i++){
    const a=i*tau/94
    const len=tau/94*(.36+.6*rand())
    b.arc(p,111.4,a,a+len,.55)
    b.arc(p,112.8,a+.006,a+.043,.7)
    b.mark(Q(107.64+rand(),a),.36)
  }
  for(let j=0;j<260;j++){
    const t=tau*j/260
    b.tip(Q(110.93+rand()*1.2,t),Q(113.44,t-.019),.52)
    if(rand()<.74)b.tip(Q(106.6+1.88*rand(),t),Q(110.91,t-.016),.51)
  }
  b.arc(p,109.21,-1.79,.12,.63)
  b.arc(p,108.12,1.3,4.32,.51)
  b.arc(p,114.02,0,tau,.9)
  b.arc(p,115.03,0,tau,.57,paper)
  for(let i=0;i<n;i++){
    const a=i*da+(p===rear?.025:0)
    const hand=i%2?1:-1
    const q=(s:number,h:number)=>Q(h,a+da*s)
    // Alternating shoulder blocks and a narrow sipe in each block.
    const crown=[q(.04,119.1),q(.16,121.9),q(.72,122.12),q(.84,121.76),q(.89,120.1),q(.76,118.89)]
    b.fill(crown,ink,.48,paper)
    const foot=[q(.06,116.32),q(.46,116.17),q(.77,117.02),q(.7,118.41),q(.26,118.16),q(-.02,117.52)]
    b.fill(foot,graphite,.42,paper)
    b.edge(q(.24,119.8),q(.59,119.86),.36,ivory)
    b.cut(q(.17,120.79),q(.69,120.94),.44,paper)
    b.tip(q(.32,116.58),q(.5,117.98),.45,paper)
    b.tip(q(.76,118.54),q(.85+hand*.06,116.57),.54,paper)
    b.mark(q(.44,120.37),.31,jet)
  }
  b.arc(p,122.42,0,tau,1.11,jet)
  for(let i=0;i<270;i++){
    const a=i*tau/270
    b.cut(Q(114.88,a),Q(117.27,a+.009),mix(.46,.92,rand()))
  }
}

/** Concentric turns of stipple darken towards the brake drum shoulder. */
function drum(b:RoadPen){
  const p=front
  b.disc(p,44,paper,1.37)
  b.arc(p,41.35,0,tau,.75)
  b.arc(p,36.18,0,tau,.94)
  b.arc(p,34.72,0,tau,.66)
  b.arc(p,33.8,.19,2.63,1.17)
  for(let i=0;i<8;i++){
    const a=i*tau/8+.1
    const v=around(p,39.55,a)
    b.hex(v,2.21,a)
  }
  for(let i=0;i<115;i++){
    const a=i*tau/115
    if(Math.cos(8*(a-.1))>.66)continue
    b.cut(around(p,40.6,a+.024),around(p,36.9,a),.42,graphite)
  }
  const rand=spacing(451354)
  for(let row=0;row<11;row++){
    const r=15+1.74*row
    const n=Math.ceil(r*tau/1.87)
    for(let j=0;j<n;j++){
      const a=tau*(j+.5*(row%2))/n
      const tonality=limit(.48+.36*Math.cos(a-.48)+.12*row/10)
      if(rand()>tonality+.3)continue
      b.mark(around(p,r+.28*rand(),a),.28+.36*tonality)
    }
  }
  for(let i=0;i<46;i++){
    const a=tau*i/46
    b.arc(p,30.86,a,a+.052,.46)
  }
  b.disc(p,15.4,ink,.88)
  b.disc(p,13.68,paper,.78)
  b.arc(p,11.85,0,tau,.73)
  // The operating cam is on the stationary brake plate.
  const cam:XY=[479.3,351.65]
  b.disc(cam,6.17,paper,1.12)
  b.fill([[475.6,351.7],[482.9,352.9],[487.45,335.2],[481.52,333.82]],shade,.88)
  b.hex(cam,2.58)
  b.hex([484.5,335.25],2.25)
}

export function wheels(b:RoadPen){
  for(const p of [front,rear]){
    lace(b,p,false)
    lace(b,p,true)
    wireRim(b,p)
    tread(b,p)
  }
  drum(b)
}

/** Separate ground impression so a registration proof can omit it. */
export function grounding(b:RoadPen){
  const rand=spacing(1172)
  const spot=(x:number,y:number,density:number)=>{
    const r=(.29+.39*rand())*density
    if(r>.18)b.mark([x,y],r,ink)
  }
  for(let k=0;k<1840;k++){
    const x=313+811*rand(),u=(rand()+rand()-1),y=floorY-2+8.3*u
    const coverage=limit(Math.min((x-313)/75,(1125-x)/86))*(1-.59*Math.abs(u))
    spot(x,y,.34+.62*coverage)
  }
  for(const [x] of [front,rear]){
    for(let i=0;i<2480;i++){
      const u=(rand()+rand()-1),v=rand()+rand()-1
      const density=limit(1.22-.73*Math.abs(u)-.66*Math.abs(v))
      spot(x+119*u,floorY-1.5+8.65*v,density)
    }
    for(let i=0;i<57;i++){
      const u=rand()*2-1
      const y=floorY+.4+2.18*u
      b.tip([x-46*rand(),y],[x+43*rand(),y+.16],.43*(1-.41*Math.abs(u)))
    }
  }
}
