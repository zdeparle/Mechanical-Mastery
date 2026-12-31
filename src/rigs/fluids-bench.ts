import { Axon } from './axon'
import { fmt } from './factory'
import { gravity } from './physics'
import { accent, ink, mint, muted, paper, part, Plate, tau, wash } from './plate'
import type { depthProbe, flowSplit } from './fluids'
import type { Point, Values } from './types'

type Probe=ReturnType<typeof depthProbe>
type Split=ReturnType<typeof flowSplit>
const liquid='#E0ECE6',line='#B1CCC4'
const ring=(i:number,n:number,r:number):Point=>[r*Math.cos(i*tau/n),r*Math.sin(i*tau/n)]

/** The zero tick really is above the low stop. A negative reading is
 * possible with the evacuated lid even though absolute pressure is positive.
 */
function manometer(p:Plate,z:Probe,prior?:Probe) {
  p.at(698,251,0,()=>{
    const angle=(kpa:number)=>-tau*7/12+(kpa+10)*tau/165
    p.circle(0,0,174,wash,ink,3)
    p.circle(0,0,168,paper,ink,1.2)
    p.arc(0,0,171,0,2.4,ink,2)
    p.circle(0,0,160,ink,ink,2)
    p.circle(0,0,154,paper,ink,1)
    for(let i=0;i<=110;i++){
      const k=i-10,a=angle(k),end=k%10===0?124:k%5===0?132:140
      if(p.reduced&&k%5!==0)continue
      p.at(0,0,a,()=>p.line(end,0,148,0,k<0?accent:ink,k%10===0?3:1.3))
      if(k===-10||k%20===0)p.value(k===-10?'−10':String(k),101*Math.cos(a),101*Math.sin(a),k<0?accent:ink,22)
    }
    p.arc(0,0,149,angle(-10),angle(0),accent,2)
    for(const x of [-51,51])p.bolt(x,110,6,x)
    p.value('kPa',0,97,muted,26)
    if(prior)p.at(0,0,angle(prior.gauge/1000),()=>p.ghost([[0,0],[143,0]]))
    p.at(0,0,angle(z.gauge/1000),()=>{
      p.face([[-34,-7],[16,-4],[140,-.4],[140,.4],[16,4],[-34,7]],part,0,0,1.5,accent)
      p.line(-27,-3,25,-2,paper,1)
    })
    p.circle(0,0,14,paper,ink,2)
    p.bolt(0,0,8)
  })
}

/** A sealed sliding probe. Depth is measured to the two side ports,
 * not the top of the housing. One model metre spans 56 drawing units.
 */
function vessel(p:Plate,z:Probe,prior?:Probe) {
  const a=new Axon(p,262,467,1,[0,0,0],13)
  const cap=380+22*p.explode,surface=329,tap=surface-56*z.depth
  const level=(height:number)=>a.q(0,0,height)[1],y=level(surface),Y=level(tap)
  const x=a.cx,ry=a.eye[2],R=118
  const studs=Array.from({length:6},(_,i)=>ring(i+.5,6,131)).sort(([X,Y],[u,v])=>(X-u)*a.eye[0]+(Y-v)*a.eye[1])
  p.shadow(x,470,191,46)
  for(const [u,v] of studs.filter((_,i)=>i!==1&&i!==4))a.tube([u,v,-3],[u,v,13],13,'hatched')
  a.tube([0,0,13],[0,0,32],144)
  a.tube([0,0,32],[0,0,37],125,'dark')
  for(const [u,v] of studs.slice(0,3))a.tube([u,v,32],[u,v,380],5.5,'plain',1.5)
  // Project the glass and liquid independently. The meniscus stays
  // stationary all the way through the lowering stroke.
  const top=level(380),bottom=level(37)
  p.circle(x,bottom,R,paper,ink,2,R*ry)
  p.box(x-R,top,2*R,bottom-top,paper)
  p.circle(x,top,R,paper,ink,2,R*ry)
  p.circle(x,bottom,R-5,liquid,mint,1.5,(R-5)*ry)
  p.box(x-R+5,y,2*R-10,bottom-y,liquid)
  p.circle(x,y,R-5,line,mint,2,(R-5)*ry)
  for(const s of [-1,1]){
    const edge=x+s*R
    p.line(edge,top,edge,bottom,ink,2.5)
    p.line(edge-s*5,top,edge-s*5,y,muted,1.2)
    p.line(edge-s*5,y,edge-s*5,bottom,mint,1.3)
    for(const d of [14,20,43])p.line(edge-s*d,top+14,edge-s*d,bottom+9,'#FFFFFFAD',d===20?5:1.5)
    if(!p.reduced)for(const d of [8,10,13,17,24,32]){
      const u=R-d,o=Math.sqrt(R*R-u*u)*ry
      p.line(x+s*u,top+o,x+s*u,bottom+o,'#191A1842',.9)
    }
  }
  for(let i=0;i<=25;i++){
    if(p.reduced&&i%5)continue
    const h=level(surface-56*i/5)
    p.line(x+48,h,x+(i%5?57:66),h,i%5?muted:ink,i%5?1.2:2.2)
  }
  if(prior)p.ghost([[x-42,level(surface-56*prior.depth)],[x+55,level(surface-56*prior.depth)]])
  a.tube([0,0,tap+20],[0,0,cap],4,'plain',1.6)
  a.tube([0,0,tap+13],[0,0,tap+23],11,'hatched')
  a.tube([0,0,tap-9],[0,0,tap+14],19,'study')
  a.tube([0,0,tap-12],[0,0,tap-9],16)
  p.circle(x-4,Y,3,ink,paper,1)
  p.circle(x+12,Y,2.5,ink,paper,1)
  for(const [u,v] of studs.slice(3))a.tube([u,v,32],[u,v,380],5.5,'plain',1.5)
  if(p.explode){
    a.tube([0,0,380],[0,0,384],R+3,'dark')
    a.plane([0,0,384],'top',()=>p.circle(0,0,R-7,paper,ink,2))
    for(const [u,v] of studs)a.witness([u,v,380],[u,v,cap])
  }
  a.tube([0,0,cap],[0,0,cap+13],143)
  a.tube([0,0,cap+13],[0,0,cap+15],106)
  for(const [u,v] of studs)a.screw(u,v,cap+13,9,12*p.explode)
  for(const [r,h,l] of [[25,15,20],[17,20,31],[12,31,37],[5,37,46]])a.tube([0,0,cap+h],[0,0,cap+l],r)
  for(const [r,h,l] of [[16,15,22],[10,22,28],[13,28,34]])a.tube([60,0,cap+h],[60,0,cap+l],r,'hatched')
  a.plane([60,0,cap+34],'top',()=>p.circle(0,0,7,ink))
  const d=74
  p.line(d,y,x-33,y,muted,1.5,[7,6])
  p.line(d,Y,x-8,Y,accent,1.8,[7,6])
  p.dim(d,y,d,Y,'',accent)
  p.value(fmt(z.depth,3)+' m',x,516,accent,29)
}

/** Forces use absolute pressures on the same representative area.
 * The graph uses gauge pressures so the surface offset is evident.
 */
function column(p:Plate,v:Values,z:Probe,prior?:Probe) {
  const x=173,top=167,h=34*z.depth,y=top+h,F=.72
  p.label('Column forces',34,33,ink,26,'left')
  const guide=(Y:number)=>p.line(x-90,Y,355,Y,muted,1.2,[6,6])
  guide(top);guide(y)
  if(h>0){
    p.box(x-54,top,108,h,liquid,ink,0,2)
    p.dim(332,top,332,y,'')
    p.value('h',359,top+h/2,ink,27)
    p.arrow(x,top+h/2,x,top+h/2+F*z.column/1000,'load',3)
    p.line(81,top+h/2,x-8,top+h/2,accent,1)
    p.value('W',64,top+h/2,accent,27)
  }
  p.arrow(x,top-(101.325+v.cover)*F,x,top,'load')
  p.arrow(x,y+z.absolute/1000*F,x,y,'reaction')
  p.value('p₀ A',x+28,top-38,accent,26,'left')
  p.value('p A',x+28,y+38,mint,26,'left')
  p.value('h = '+fmt(z.depth,3)+' m',180,509,ink,29)
  p.label('Depth',425,33,muted,24,'left')
  p.value('Gauge pressure (kPa)',916,33,ink,24,'right')
  const X=(kpa:number)=>563+3.48*kpa,Y=(m:number)=>108+61*m
  for(const k of [-10,0,20,40,60,80,100]){
    p.line(X(k),Y(0),X(k),Y(5),k?wash:ink,k?2:2.5)
    p.value(k<0?'−10':String(k),X(k),77,muted,21)
  }
  for(let i=0;i<=5;i++){
    p.line(X(-10),Y(i),X(100),Y(i),i?wash:ink,2)
    p.value(i+' m',500,Y(i),muted,22,'right')
  }
  const rise=gravity*v.density*5/1000
  if(v.cover)p.path([[X(0),Y(0)],[X(rise),Y(5)]],muted,3,undefined,[10,8])
  p.line(X(v.cover),Y(0),X(v.cover+rise),Y(5),mint,4)
  p.circle(X(v.cover),Y(0),6,paper,mint,3)
  if(prior)p.circle(X(prior.gauge/1000),Y(prior.depth),10,paper,muted,2)
  const u=X(z.gauge/1000),w=Y(z.depth)
  p.line(X(-10),w,u,w,accent,2,[7,6])
  p.circle(u,w,10,part,paper,2)
  p.value(fmt(z.gauge/1000,3)+' kPa',455,472,accent,28,'left')
  if(v.cover){
    p.line(732,472,785,472,muted,3,[10,8])
    p.text('Vented',802,472,muted,24,'left')
  }
}

export function drawPressure(p:Plate,v:Values,z:Probe,prior?:Probe) {
  if(p.diagram)return column(p,v,z,prior)
  vessel(p,z,prior)
  manometer(p,z,prior)
  p.text('Surface',479,33,muted,25,'left')
  p.value(fmt(v.cover)+' kPa',594,33,ink,26,'left')
  p.value(fmt(v.density)+' kg/m³',932,33,muted,25,'right')
  p.value(fmt(z.gauge/1000,3)+' kPa',698,466,accent,35)
  p.label('Relative to room',698,508,muted,22)
}

/** Both bores use the same transverse scale. A short plug of dye
 * occupies the volume passing in Δt at *this* steady controller setting.
 * The replay increases the supply, it does not integrate a transient.
 */
function hose(a:Axon,z:number,r:number,run:number,before?:number){
  const p=a.p,x0=29+41*p.explode,x1=353+41*p.explode,front=x1-28
  const vec=[a.horizontal[0],a.vertical[0]],len=Math.hypot(...vec)
  const x=vec[1]/len,y=-vec[0]/len
  const edge=(X:number,R:number):Point=>{
    const [u,v]=a.q(X,0,z)
    return [u+R*x*a.s,v+R*y*a.s]
  }
  const section=(start:number,end:number,R:number,fill:string,stroke:string,width:number)=>{
    a.plane([start,0,z],'right',()=>p.circle(0,0,R,fill,stroke,width))
    p.face([edge(start,R),edge(start,-R),edge(end,-R),edge(end,R)],fill,0,0,0)
    for(const k of [-R,R])p.line(...edge(start,k),...edge(end,k),stroke,width)
    a.plane([end,0,z],'right',()=>p.circle(0,0,R,fill,stroke,width))
  }
  const coupling=(d:number)=>{
    a.tube([d-5,0,z],[d+4,0,z],r+10,'hatched')
    a.tube([d+4,0,z],[d+10,0,z],r+8)
  }
  coupling(x0)
  section(x0+10,front,r+6,paper,ink,2)
  section(x0+10,front,r,liquid,mint,1.5)
  if(run>0)section(x0+12,x0+12+run,r,part,accent,1.2)
  if(before!==undefined){
    a.plane([x0+12+before,0,z],'right',()=>{
      p.c.setLineDash([5,4])
      p.circle(0,0,r+7,'transparent',muted,2)
      p.c.setLineDash([])
    })
  }
  p.line(...edge(x0+10,r*.68),...edge(front,r*.68),'#FFFFFFAC',Math.min(4,r*.19))
  p.line(...edge(x0+10,-r-3),...edge(front,-r-3),muted,.9)
  coupling(front)
  a.tube([front+10,0,z],[x1,0,z],r+7)
  a.plane([x1,0,z],'right',()=>{
    p.circle(0,0,r+4,paper,ink,1.5)
    p.circle(0,0,r,liquid,ink,2)
    p.arc(0,0,r*.9,tau*.32,tau*.72,mint,1.4)
  })
}

function flowMeter(a:Axon,x:number,y:number,z:number,r:number,fraction:number) {
  const p=a.p
  a.tube([x,y+13,z],[x,y-15,z],r)
  a.tube([x,y-15,z],[x,y-21,z],r+2,'hatched')
  a.plane([x,y-21,z],'front',()=>{
    p.circle(0,0,r*.88,paper,ink,2)
    for(let i=0;i<=20;i++)if(!p.reduced||i%5===0){
      p.at(0,0,(-.6+i/30)*tau,()=>p.line(.8*r,0,(i%5?.7:.58)*r,0,ink,i%5?1.25:2.5))
    }
    p.at(0,0,(-.6+fraction*2/3)*tau,()=>p.face([[-7,-3],[r*.77,0],[-7,3]],part,0,0,1.5,accent))
    p.bolt(0,0,5)
    p.line(-8,.58*r,8,.58*r,muted,1)
  })
}

function manifold(p:Plate,v:Values,z:Split,ms:number,prior?:Split) {
  const a=new Axon(p,449,260,1,[0,0,0],17)
  const tube=(x:number,X:number,z:number,r:number,h=false)=>a.tube([x,0,z],[X,0,z],r,h?'hatched':'plain')
  tube(-395,-259,0,28)
  tube(-381,-368,0,38,true)
  tube(-333,-283,0,39)
  flowMeter(a,-308,-33,0,35,z.supply*60000/24)
  tube(-269,-237,0,29)
  tube(-250,-237,0,37,true)
  a.block(-237,-38,-145,94,76,290)
  a.block(-227,-42,-137,74,4,274,'hatched')
  for(const h of [-97,97]){
    for(const x of [-215,-165])for(const s of [-1,1])a.plane([x,-42,h+27*s],'front',()=>p.bolt(0,0,7,x+s))
    a.plane([-190,-42,h],'front',()=>{
      p.box(-14,-17,28,34,paper,ink)
      p.label(h>0?'A':'B',0,0,ink,25)
    })
  }
  if(z.supply>0)a.plane([-190,-42,0],'front',()=>{
    for(const s of [-1,1])if(s===1?z.B:z.A)p.arrow(0,3*s,0,51*s,'reaction',3.5)
  })
  for(const k of ['A','B'] as const){
    const h=k==='A'?97:-97,r=v['bore'+k]*1.7
    const dx=p.explode*41,hub=-98+dx
    const speed=k==='A'?z.a:z.b,before=k==='A'?prior?.a:prior?.b
    // Union, adjustable head, removable guide screws and discharge sleeve.
    tube(-143,-130,h,36,true)
    tube(-130,-116,h,27)
    if(dx)a.witness([-116,0,h],[-116+dx,0,h])
    tube(-116+dx,hub,h,31)
    a.block(hub,-43,h-47,72,86,94)
    for(const y of [-29,29])for(const x of [hub+13,hub+59])a.screw(x,y,h+47,7,20*p.explode)
    a.tube([hub+36,0,h+47],[hub+36,0,h+57],15,'dark')
    a.tube([hub+36,0,h+57],[hub+36,0,h+70],25,'hatched')
    a.plane([hub+36,0,h+70],'top',()=>{
      p.circle(0,0,18,wash,ink,1)
      const q=k==='A'?v.share:100-v.share
      p.at(0,0,(-.6+q/150)*tau,()=>p.line(4,0,24,0,part,6))
    })
    flowMeter(a,hub+36,-47,h,32,z[k]*60000/24)
    tube(hub+72,hub+82,h,r+9,true)
    tube(hub+82,25+dx,h,r+6)
    hose(a,h,r,speed*ms*3.4,before===undefined?undefined:before*ms*3.4)
  }
  p.value('IN   '+fmt(z.supply*60000,2)+' L/min',31,36,ink,27,'left')
  p.value('A   Ø'+fmt(v.boreA)+' mm   '+fmt(z.A*60000,2)+' L/min',932,36,ink,26,'right')
  p.value('B   Ø'+fmt(v.boreB)+' mm   '+fmt(z.B*60000,2)+' L/min',932,505,ink,26,'right')
  p.value(ms+' ms',33,505,accent,26,'left')
  p.text('of flow',136,505,muted,25,'left')
}

/** Imagine catching a second's flow before it leaves each bore.
 * Make the cross-section legible by expanding only the transverse axis.
 * An unchanged longitudinal scale during replay keeps lengths comparable.
 */
function sweptVolumes(p:Plate,v:Values,z:Split,scale:number,prior?:Split){
  p.label('In one second',34,36,ink,25,'left')
  p.value(fmt(z.supply*1e6,2)+' mL',476,36,mint,28)
  p.value(fmt(z.mass,4)+' kg',922,36,ink,27,'right')
  const origin=278
  for(const k of ['A','B'] as const){
    const y=k==='A'?161:362,bore=v['bore'+k],r=bore*2.18
    const d=k==='A'?z.a:z.b,D=k==='A'?prior?.a:prior?.b
    const end=origin+scale*d
    p.label(k,46,y,ink,32)
    p.circle(147,y,r+7,wash,ink,2)
    p.circle(147,y,r,liquid,mint,2)
    p.line(147-r,y,147+r,y,ink,1.5)
    p.line(147,y-r*.3,147,y+r*.3,ink,1)
    p.value('Ø'+fmt(bore)+' mm',147,y+81,ink,24)
    p.line(origin,y-r-10,origin,y+r+10,ink,2)
    if(d>0){
      p.box(origin,y-r,scale*d,2*r,liquid,mint,0,2.4)
      p.line(end,y-r,end,y+r,part,5)
      p.arrow(origin+2,y,Math.max(end-3,origin+2),y,'reaction',3.5)
    }
    if(D!==undefined)p.ghost([[origin+scale*D,y-r-10],[origin+scale*D,y+r+10]])
    p.value(fmt(d,3)+' m',origin,y+81,accent,26,'left')
    p.value(fmt(z[k]*1e6,2)+' mL',922,y+81,ink,26,'right')
  }
  p.text('Both lengths use the same scale. Bores are enlarged.',480,507,muted,24)
}

export function drawFlow(p:Plate,v:Values,z:Split,end:Split,prior?:Split,base?:Split) {
  const fastest=Math.max(end.a,end.b,base?.a??0,base?.b??0,.01)
  if(p.diagram)sweptVolumes(p,v,z,622/fastest,prior)
  else manifold(p,v,z,Math.min(30,Math.floor(68/fastest)),prior)
}
