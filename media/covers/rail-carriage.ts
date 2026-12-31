import {
  Axon, Burin, Lathe, chain, graphite, ink, ivory, mul, paper, rectangle, roundrect, screw,
  shade, tau, type XY
} from './rail-engrave'
import { table, type Layout } from './rail-stand'

export const opticsHeight=225.5,shoeLevel=109.5
/** G is the leveling axis. The optical center sits 77 units forward of
 * the axis after panning about the vertical. A common datum seats the
 * base of the shoe flush on the upper face of the turntable. */
export function gimbal(d:Layout){
  const G=new Axon(d.point(d.head,0,0),23.75)
  const F=new Axon(G.center,36.5)
  const B=new Axon(F.p(77,0,opticsHeight),36.5)
  return {G,B}
}

const stations=[-117,117] as const
const drum=27
/** The shaft center is a radius along the surface normal at contact.
 * The bogie slots allow the small offset from the level camera shoe. */
export function axleAt(d:Layout,x:number,z:number){
  const [u,v]=d.point(x,z,0),s=d.slope(x),r=drum/Math.hypot(1,s)
  return [u+r*(table.h[0]+s*table.x[0]),v+r*(table.h[1]+s*table.x[1])] as XY
}
function runningGear(b:Burin,d:Layout,q:number){
  const x=d.head+q
  const t=new Lathe(b,axleAt(d,x,103),table.out())
  // The 16-unit tread rolls on the section. The wide outriggers are
  // axle retainers. Their lower edges clear the plate and the beam.
  t.tube(0,15,24.6,'satin',shade,1.65)
  t.tube(15,20,21.2,'solid',paper)
  t.disk(20,15.1,shade,1.2)
  t.disk(20,9,ink,1.03)
  t.tube(20,187,7,'lined',ink)
  t.tube(95,111,drum,'black',shade,1.81)
  t.disk(111,23,ink,1.24)
  t.ring(111,20,1.4,paper)
  t.disk(111,17,shade,1.32)
  t.ring(111,15,.78,graphite)
  t.tube(111,122,10,'satin',shade)
}

function retainingDisc(b:Burin,d:Layout,q:number){
  const x=d.head+q
  const t=new Lathe(b,axleAt(d,x,-80),table.out())
  t.tube(0,6,19,'solid',paper)
  t.tube(6,11,21.4,'satin',shade)
  t.tube(11,31,26.4,'lined',paper,1.82)
  for(let i=0;i<32;i++){
    const theta=((i+.5)/32-.5)*Math.PI
    b.cut(t.p(12,26.4,theta),t.p(30,26.4,theta),.72)
  }
  t.ring(31,24.4,.88)
  t.ring(31,23.2,.56,graphite)
  b.line(t.arc(31,21.6,-.8,.51),2.1,ivory)
  for(let i=0;i<96;i++){
    const a=tau*i/96
    b.cut(t.p(31,23,a),t.p(31,20.2,a),.68)
  }
  t.disk(31,18.7,ink,.71)
  t.ring(31,17.2,.75,paper)
  t.tube(31,34,14.6,'satin',paper,1.14)
  t.disk(34,12.1,shade,.86)
  screw(b,t.at(34),table.out(),8.7,3.2)
}

function truss(b:Burin,G:Axon,z:number){
  const S=G.side(z)
  const profile:XY[]=[
    [-137,22],[-133,14],[-109,14],[-93,31],[-84,34],[84,34],[93,31],[109,14],
    [133,14],[137,22],[137,49],[129,57],[-129,57],[-137,49],
  ]
  const side=chain(S,profile)
  b.slab(side,mul(G.z,16),shade,1.69)
  b.hatch(side,G.h,2.72,x=>1.18+.24*Math.sin(x*6.28))
  const window=roundrect(S,-91,36,182,14,4)
  b.fill(window,ink,.82)
  b.line(roundrect(S,-88,38,176,9,3),.78,paper,true)
  for(let k=-23;k<=23;k++)b.cut(S(k*2.8,38.4),S(k*2.8,45.6),.77,paper)
  for(const s of [-1,1]){
    const q=s*75
    screw(b,S(q,43),G.out(),4.4,2.4,true)
    const cheek=chain(S,[[90*s,36],[101*s,53],[130*s,53],[137*s,45],[137*s,23],[129*s,15],[108*s,15]])
    b.fill(cheek,ink,1.24)
    b.hatch(cheek,G.h,2.78,.64,paper)
    b.line(cheek,1.4,ink,true)
  }
  b.edge(S(-129,53),S(129,53),1.29,ivory)
  b.edge(S(-129,55.2),S(129,55.2),1.48)
}

function thumb(b:Burin,G:Axon,x:number,z:number,height:number){
  const t=new Lathe(b,G.p(x,z,64),G.h)
  t.tube(-.4,3.4,12.2,'satin',ink,1)
  t.tube(3.4,height,7.8,'solid',ink)
  for(let i=4;i<height-.7;i+=2.05){
    b.line(t.arc(i,7.81),.91,paper)
    b.line(t.arc(i+.7,7.9,-1.2,-.5),.48,ivory)
  }
  t.tube(height-.5,height+1.4,18.1,'solid',ink,1)
  t.tube(height+1.4,height+14,21,'knurl',paper,1.6)
  t.ring(height+14,18,.6)
  t.disk(height+14,5.7,ink,.5)
  b.line(t.arc(height+14,5,-1.1,1.24),.6,paper)
}

function deck(b:Burin,G:Axon){
  const T=G.top(64)
  b.block(G,-136,-79,55.5,272,158,8.5,6)
  const seam=rectangle(T,-131,-74,262,148,4)
  b.line(seam,.95,graphite,true)
  const recess=rectangle(T,-97,-66,194,132,7)
  b.fill(recess,ink,.74)
  b.hatch(recess,G.z,3.44,.87,paper)
  for(const s of [-1,1]){
    const face=roundrect(T,s<0?-126:108,-29,18,33,8)
    b.fill(face,ink,.75)
    b.line(roundrect(T,s<0?-124:110,-26,14,26,5),.72,paper,true)
    for(const z of [-57,57])screw(b,T(s*90,z),G.h,6,2.5)
  }
  thumb(b,G,-119,-51,9)
  thumb(b,G,117,27,22)
}

function saddle(b:Burin,G:Axon){
  const t=new Lathe(b,G.p(0,0,64),G.h)
  b.block(G,-64,-58,64,128,116,8,5,'dusk')
  for(const x of [-53,53])for(const z of [-46,46])screw(b,G.p(x,z,72),G.h,5.7,3.4)
  t.tube(8,12,54,'solid',paper)
  t.tube(12,21.4,58,'satin',paper,1.74)
  t.ring(21.4,52,.85)
  t.tube(21.4,25.6,43,'solid',paper)
  t.tube(25.6,42.5,39.5,'knurl',paper)
  t.tube(42.5,shoeLevel-64,43,'solid',shade)
  // A short lock acts radially on the pan collar.
  b.block(G,31,-16,88,27,32,16,2,'clean')
  const side=new Lathe(b,G.p(55,0,96),G.x)
  side.tube(0,5,6.7,'black',shade,1)
  side.tube(5,21,9.5,'knurl',paper,1.36)
  side.socket(21,4.75)
}

export function carriage(b:Burin,d:Layout){
  const {G}=gimbal(d)
  truss(b,G,63)
  // A central cutout above each axle clears the full tread circle.
  for(const q of stations)b.block(G,q-8,14,38,16,64,17.5,2,'dusk')
  for(const q of stations)runningGear(b,d,q)
  for(const q of stations)b.block(G,q-8,-78,38,16,64,17.5,2,'dusk')
  truss(b,G,-79)
  deck(b,G)
  saddle(b,G)
  for(const q of stations)retainingDisc(b,d,q)
}
