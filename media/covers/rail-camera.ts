import {
  Axon, Burin, Lathe, chain, curve, graphite, ink, ivory, limit, mul,
  paper, rectangle, roundrect, screw, shade, tau, type XY
} from './rail-engrave'
import { gimbal, opticsHeight, shoeLevel } from './rail-carriage'
import type { Layout } from './rail-stand'

function shoe(b:Burin,F:Axon){
  // A dovetail shoe sits on the turntable. The shoulders under the
  // camera base retain it, with a captive lock through the near lip.
  const floor=shoeLevel-opticsHeight
  b.block(F,-122,-41,floor,90,82,17,4,'dusk')
  const front=F.side(-41)
  const panel=rectangle(front,-119,floor+2.4,84,12,1)
  b.fill(panel,paper,1.18)
  b.hatch(panel,F.h,2.85,t=>.45+.95*Math.abs(t-.46))
  b.stipple(panel,174,()=>.45,.43)
  b.block(F,-140,-49,-99,127,98,3.5,2,'dusk')
  b.block(F,-151,-58,-95.5,141,116,13,3,'stipple')
  const side=F.side(-58)
  b.fill(rectangle(side,-131,-93.6,95,9,1),ink)
  for(let i=0;i<3;i++){
    const u=-124+i*31
    b.fill(rectangle(side,u,-90.7,21,3,1),paper)
    for(let j=0;j<=5;j++)b.edge(side(u+2+3*j,-90.7),side(u+2+3*j,-87.7),.78)
  }
  for(const u of [-141,-25])screw(b,side(u,-89),F.out(),3.5,3)
  const end=F.end(-10)
  b.fill(roundrect(end,-36,-93.5,81,8.3,3),ink,.61)
  b.edge(end(-30,-90.5),end(39,-90.5),.94,ivory)
  b.block(F,-187,-92,-82.5,193,184,8,3,'dusk')
  b.edge(F.p(-183,-92,-80.3),F.p(2,-92,-80.3),.89,ink)
}

function battery(b:Burin,F:Axon){
  const rear=new Lathe(b,F.p(-260,-66,-35),F.x)
  rear.tube(0,22,17,'satin',shade,1.55)
  rear.ring(22,14,.96)
  const vent=F.side(-80)
  const slab=rectangle(vent,-237,-58,40,114,8)
  b.slab(slab,mul(F.z,160),paper,1.87)
  b.hatch(slab,F.h,2.54,1.47)
  for(let i=0;i<7;i++){
    const u=-232+i*4.1
    const fin=rectangle(F.top(56),u,-70,1.63,144)
    b.fill(fin,ink)
  }
  const grip=F.side(-95)
  const plate=rectangle(grip,-225,-59,31,119,6)
  b.slab(plate,mul(F.z,16),paper,1.63)
  b.line(rectangle(grip,-221,-56,24,111,4),.87,graphite,true)
  const slot=roundrect(grip,-218,-35,16,69,6)
  b.fill(slot,ink,1.18)
  b.line(roundrect(grip,-216,-33,12,65,5),.65,paper,true)
  for(let j=-9;j<=9;j++){
    const h=j*3.2
    b.cut(grip(-215,h),grip(-205,h+.5),.95,paper)
    if(j%3===0)b.mark(grip(-212,h+1.4),.54,ivory)
  }
  for(const h of [-45,44])screw(b,grip(-210,h),F.out(),4.8,3.4,true)
  b.block(F,-216,-86,58,34,57,17,3)
  b.fill(rectangle(F.side(-86),-211,61,24,12,1.5),ink,.76)
  screw(b,F.p(-202,-86,66),F.out(),4.2,2.6)
}

function cameraMount(b:Burin,F:Axon){
  // The four pillar fasteners and the annulus are seen past the lens.
  const E=F.end(0)
  const wall=rectangle(E,-102,-73,204,147,9)
  b.fill(wall,ink,1.92)
  const inner=rectangle(E,-96,-69,192,138,5)
  b.fill(inner,paper,.75)
  b.hatch(inner,F.h,2.03,1.04)
  b.fill(rectangle(E,-84,-61,168,123,4),ink,1.11)
  b.line(rectangle(E,-81,-59,162,119,3),.76,paper,true)
  for(const s of [-1,1]){
    const post=rectangle(E,s>0?80:-101,-67,21,134,3)
    b.fill(post,paper,1.44)
    const v=s*90
    const strip=roundrect(E,v-6,-49,12,98,4)
    b.fill(strip,ink)
    b.hatch(strip,F.h,2.5,.59,shade)
    for(const k of [-1,1])screw(b,E(v,56*k),F.x,5.1,3.1,true)
  }
  const t=new Lathe(b,F.center,F.x)
  t.tube(0,16,66,'black',paper,1.5)
  t.ring(16,63,.76)
  t.ring(16,61,.94)
  for(let i=0;i<10;i++){
    const a=tau*i/10+.03
    screw(b,t.p(16,60,a),F.x,3.12,2.27)
  }
  t.tube(16,23,56,'knurl',paper,1.32)
}

function shell(b:Burin,F:Axon){
  const near=F.side(-102)
  const main=rectangle(near,-202,-74.5,202,148.5,9.4)
  b.slab(main,mul(F.z,204),ink,1.94)
  cameraMount(b,F)
  // Machined case shoulder, narrow ventilated seam, removable side cover.
  b.fill(main,ink,1.63)
  b.line(rectangle(near,-199,-72,196,143.6,8),.88,paper,true)
  const cover=rectangle(F.side(-108),-194,-70.5,184,140,7)
  b.slab(cover,mul(F.z,6),paper,1.67)
  const fin=rectangle(F.side(-104),-8,-62,5,122,1)
  b.fill(fin,shade,1.08)
  b.hatch(fin,F.x,2.1,.65)
  const face=F.side(-110)
  const skin=rectangle(face,-190,-67.5,177,133,5.2)
  b.slab(skin,mul(F.z,2),paper,1.38)
  b.stipple(skin,1898,(x,y)=>.27+.62*x+.25*y,.39)
  b.edge(face(-187,63),face(-22,63),1,ivory)
  b.edge(face(-160,-63),face(-21,-63),.64,graphite)
  for(const h of [-57,55])screw(b,face(-24,h),F.out(),5.42,3.6,true)
  const latch=rectangle(face,-131,57,25,9,1.4)
  b.fill(latch,ink,1)
  b.fill(rectangle(face,-126,59,11,4),paper)
  b.edge(face(-121,59),face(-121,63),1.44)
}

function heatSink(b:Burin,F:Axon){
  const P=F.side(-110)
  const panel=rectangle(P,-185,-62,112,119,5)
  b.fill(panel,paper,1.54)
  const sunk=rectangle(P,-181,-59,105,111,3)
  b.fill(sunk,shade,1.19)
  for(let i=0;i<28;i++){
    const x=-179+i*3.74
    const bright=limit(1-Math.abs(i-10)*.13)
    const top=49.4+(i%3)*.53
    const bottom=-55.5-(i%2)*.62
    b.edge(P(x-.77,bottom),P(x-.77,top),1.33,ivory)
    b.cut(P(x,bottom),P(x,top),1.18-.34*bright,ink,.04,.055)
    b.cut(P(x+.88,10+1.1*i),P(x+.87,top),.49,graphite,.13,.08)
    b.mark(P(x-.36,top+1),.46,graphite)
    if(i%3!==1)b.mark(P(x,bottom-.91),.44)
  }
  for(const x of [-166,-91]){
    screw(b,P(x,29),F.out(),7.3,3.4,true)
    screw(b,P(x,48),F.out(),3.2,2)
  }
  screw(b,P(-166,-48),F.out(),3.2,2)
  screw(b,P(-91,-39),F.out(),6.25,2.7,true)
  const jack=F.side(-113)
  b.slab(rectangle(jack,-159,-50,49,24,3),mul(F.z,3),paper,1.35)
  b.fill(roundrect(jack,-155,-47,41,18,2),ink,.92)
  b.fill(rectangle(jack,-150,-43,31,9,1),paper,.67)
  b.edge(jack(-148,-36),jack(-122,-36),.76)
  for(let i=0;i<7;i++){
    const u=-147+i*4.1
    b.edge(jack(u,-42),jack(u,-38),1.27)
  }
}

function dial(b:Burin,F:Axon){
  const S=F.side(-110)
  const t=new Lathe(b,S(-51,-27),F.out())
  t.tube(0,4,31.4,'solid',ivory,1.21)
  t.ring(4,29,.95)
  t.tube(4,16,28.7,'solid',shade,1.26)
  for(let i=1;i<16;i++){
    const a=(i/16-.5)*Math.PI
    b.edge(t.p(5.2,28.7,a),t.p(13.6,28.7,a),2.46,paper)
    b.edge(t.p(8,28.7,a),t.p(13.6,28.7,a),.68,graphite)
  }
  t.ring(16,26.4,.89)
  t.ring(16,25,.7)
  for(let i=0;i<33;i++){
    const a=tau*i/33
    const k=i%3===0
    b.cut(t.p(16,k?21.74:23.2,a),t.p(16,25.67,a),k?1.55:.81)
  }
  t.tube(16,19,21,'satin',paper,1.07)
  t.disk(19,18.3,ink,.89)
  t.ring(19,16.44,1.26,paper)
  t.ring(19,14.2,.78,paper)
  t.disk(19,11.75,shade,.7)
  t.ring(19,9.7,.87)
  t.disk(19,8.4,ink,.68)
  b.line(t.arc(19,6.4,-1,1),.76,ivory)
  b.mark(t.p(19,6.1,3.98),1.1,ivory)
  const button=new Lathe(b,S(-51,48),F.out())
  button.tube(0,3,15.6,'satin',paper,1.2)
  button.tube(3,7,12.5,'solid',paper,1.2)
  button.disk(7,10.7,ink,.54)
  button.ring(7,8.4,.75,ivory)
  button.disk(7,6.7,graphite,.42)
  b.line(button.arc(7,5,.33,2.8),.76,paper)
  const face=F.side(-112)
  b.slab(roundrect(face,-69,6,40,20,3.5),mul(F.z,2),paper,1.26)
  for(let i=0;i<3;i++){
    const u=-62+i*13
    const q=new Lathe(b,face(u,16),F.out())
    if(i===1){
      b.fill(rectangle(face,u-3.5,10.5,7,11,1),ink)
      b.edge(face(u,12),face(u,18),.82,ivory)
    }else{
      q.disk(0,4.8,ink,.68)
      q.ring(0,3.3,.64,paper)
    }
  }
  screw(b,S(-23,33),F.out(),4.12,2.11,true)
}

function lid(b:Burin,F:Axon){
  const z=-101
  b.block(F,-180,z,71,184,202,14,5)
  const face=F.side(z)
  b.edge(face(-172,74),face(-6,74),.74)
  const ledge=F.end(4)
  b.fill(rectangle(ledge,-94,72,188,11,1),paper,.9)
  b.hatch(rectangle(ledge,-88,74,107,7),F.h,2.66,.97)
  for(const u of [-85,84])screw(b,ledge(u,78),F.x,4.22,2.6)
  const T=F.top(85)
  for(const x of [-144,-96]){
    const recess=rectangle(T,x,-55,38,117,4)
    b.fill(recess,ink,1)
    b.line(rectangle(T,x+2,-48,34,102,3),.72,paper,true)
    for(let i=0;i<9;i++){
      const u=i*10.3-42
      b.cut(T(x+6,u),T(x+31,u),1.08,ivory)
    }
  }
  for(let i=0;i<7;i++){
    const v=-72+i*22.4
    const hole=new Lathe(b,T(-12,v),F.h)
    hole.disk(0,5,ink,.72)
    hole.ring(0,6.9,.6)
  }
  for(const s of [-1,1])screw(b,T(-164,s*83),F.h,6.2,3.6,true)
}

export function camera(b:Burin,d:Layout){
  const {B}=gimbal(d)
  shoe(b,B)
  battery(b,B)
  shell(b,B)
  heatSink(b,B)
  dial(b,B)
  lid(b,B)
  grip(b,B)
}

function riser(b:Burin,F:Axon,s:-1|1){
  const x=-85,z=s*126
  const top=F.top(92)
  b.block(F,x-27,s<0?-151:62,85,54,89,7,4,'stipple')
  for(const u of [x-16,x+16])screw(b,top(u,78*s),F.h,5.4,3.4,true)
  const t=new Lathe(b,F.p(x,z,92),F.h)
  const collar=s<0?7:13
  t.tube(0,collar,26,'knurl',paper)
  t.ring(collar,22.5,.65,graphite)
  t.tube(collar,40,14.4,'solid',shade)
  for(let i=1;i<13;i++){
    const a=(i/13-.5)*Math.PI
    b.edge(t.p(collar+1.5,14.4,a),t.p(38,14.4,a),i===7?2.66:1.37,paper)
    if(i<5)b.cut(t.p(collar+2,14.4,a+.04),t.p(34,14.4,a+.04),.64,paper)
  }
  for(let i=0;i<9;i++){
    const h=collar+2+2.41*i
    b.line(t.arc(h,14.4,-.45,.69),.52,ink)
  }
  t.tube(36,40,17.9,'solid',paper)
}

function grip(b:Burin,F:Axon){
  riser(b,F,1)
  riser(b,F,-1)
  const x=-63.5,z=147,h=172,w=43
  const P=F.end(x)
  const profile:XY[]=[
    [-z,136],[-z,151],[-144,156],[-134,169],[-129,h],[129,h],[134,169],[144,156],[z,151],
    [z,136],[142,132],[109,132],[105,135],[103,139],[95,141.5],[-95,141.5],[-103,139],
    [-105,135],[-109,132],[-142,132]
  ]
  const panel=chain(P,profile)
  b.slab(panel,mul(F.x,-w),paper,1.61)
  const roof=F.top(h)
  const strip=rectangle(roof,x-w,-129,w,258)
  b.fill(strip,paper,1.14)
  b.stipple(strip,233,(u,v)=>.3+.7*v,.31)
  b.edge(roof(x-3.6,-128),roof(x-3.6,128),.66)
  b.edge(roof(x-w+2,-126),roof(x-w+2,126),.62,graphite)
  // Blind top threads are staggered between the through bores.
  for(let i=-3;i<=3;i++){
    const u=i*31.1
    const tap=new Lathe(b,roof(x-w/2,u),F.h)
    tap.ring(0,8.54,1.06)
    tap.disk(0,6.62,ink,.78)
    b.line(tap.arc(0,4.81,-1.18,1.04),.57,paper)
  }
  const facets=[
    chain(F.side(-z),[[x-w,136],[x,136],[x,151],[x-w,151]]),
    [F.p(x,-144,156),F.p(x-w,-144,156),F.p(x-w,-134,169),F.p(x,-134,169)]
  ]
  for(const [i,face] of facets.entries()){
    b.fill(face,paper,1.21)
    b.hatch(face,i?[.51,-1]:F.h,i?3.3:2.97,i?.95:1.26)
  }
  b.fill(panel,paper,1.56)
  b.stipple(panel,316,(_u,v)=>limit(v*.77),.33,graphite)
  b.line(chain(P,[[-145,139],[-145,150],[-132,168],[-128,169],[128,169],[132,168],[145,150],[145,139]]),.74)
  for(const s of [-1,1]){
    const q=chain(P,[[111*s,134],[141*s,134],[144*s,138],[144*s,152],[132*s,166],[122*s,166],
       [122*s,147],[111*s,143]])
    b.hatch(q,F.h,2.39,t=>.73+.53*t)
    b.edge(P(126*s,136),P(126*s,164),.79,ivory)
    const ramp=chain(P,[[95*s,142],[103*s,139],[108*s,134],[122*s,134],[122*s,142],[104*s,145]])
    b.hatch(ramp,F.h,1.99,1.09)
  }
  const bar=rectangle(P,-122,143,244,25,3)
  b.hatch(bar,F.h,2.5,.83)
  b.line(bar,.68,graphite,true)
  for(let i=0;i<8;i++){
    const u=(i-3.5)*31.1
    const t=new Lathe(b,P(u,156),F.x)
    t.disk(0,13,paper,.81)
    t.disk(0,10.8,ink,.82)
    b.line(t.arc(0,9.3,-1.77,1.24),.91,ivory)
    b.line(t.arc(0,8.2,-1.23,1.02),.67,shade)
    b.line(t.arc(0,6.65,-1.1,.4),.56,paper)
  }
}
