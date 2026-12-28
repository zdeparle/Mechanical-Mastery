import { Axon } from './axon'
import { fmt } from './factory'
import { accent, copper, gold, ink, iris, light, mint, muted, paper, part, tau, wash } from './plate'
import type { Plate } from './plate'
import type { Point, Values } from './types'

type Focus='joint'|'fins'|'finish'|'probe'

function glass(a:Axon,z:number) {
  const p=a.p,e=p.explode
  const flange=-72
  // Fixed front mounting ring and annular focus grip with a removable nose.
  a.tube([0,flange,z],[0,-85,z],64,'hatched')
  a.tube([0,-85,z],[0,-101,z],56)
  if(e)a.witness([0,-101,z],[0,-101-e*56,z])
  const y=-101-e*56
  a.tube([0,y,z],[0,y-31,z],58,'hatched')
  a.tube([0,y-31,z],[0,y-45,z],55)
  a.tube([0,y-45,z],[0,y-51,z],57,'hatched')
  a.plane([0,y-51,z],'front',()=>{
    for(const [r,w] of [[53,1],[50,2],[47,1],[43,3],[37,1],[34,1.5]])p.circle(0,0,r,paper,ink,w)
    p.circle(0,0,31,ink,ink,1.25)
    p.arc(0,0,24,-2.7,-1.47,paper,2.7)
    p.arc(0,0,18,-2.47,-1.55,paper,1.1)
    p.arc(0,0,25,.25,1.22,paper,1.7)
    p.circle(-12,-11,4,paper)
    for(let i=0;i<32;i++)p.at(0,0,tau*i/32,()=>p.line(0,-46,0,-50,ink,1.1))
  })
}
function housing(a:Axon,focus:Focus,fins:number,epsilon:number,thickness=0) {
  const p=a.p,e=p.explode
  p.shadow(...a.q(0,0,0),210*a.s,52*a.s,.67)
  a.block(-135,-79,0,270,158,13,'hatched')
  for(const k of [-1,1]) for(const m of [-1,1]) a.screw(k*123,m*62,13,7)
  a.block(-109,-72,13,218,144,133)
  a.plane([0,-72,79],'front',()=>{
    for(const k of [-1,1]){
      for(const j of [-1,1])p.bolt(k*94,j*53,7)
      p.box(k<0?-96:76,-36,19,72,paper,ink,0,1.5)
      for(let i=-29;i<=29;i+=6)p.line(k<0?-93:79,i,k<0?-80:92,i,ink,1.65)
    }
  })
  a.plane([109,0,82],'right',()=>{
    p.box(-60,-54,120,115,paper,ink,2,1.4)
    p.box(-53,-45,106,97,focus==='finish'?part:paper,ink,1,1.2)
    p.hatch([[-53,-45],[53,-45],[53,52],[-53,52]],focus==='finish'?10-6*epsilon:6,-1.24,ink,1)
    for(const k of [-1,1])for(const m of [-1,1])p.bolt(k*44,m*38,6)
    if(focus==='probe'){
      p.circle(0,0,24,paper,ink,1.7)
      p.circle(0,0,16,part,ink,1.5)
      p.circle(0,0,5,paper,ink)
    }
  })
  glass(a,79)
  if(focus==='finish') {
    a.block(-111,-74,146,222,148,10)
    return
  }
  const pad=focus==='joint'?Math.max(4,thickness*5):5
  const lift=focus==='joint'?37*e:24*e
  if(e)for(const dx of [-94,94])for(const dy of [-61,61]) {
    a.witness([dx,dy,146],[dx,dy,146+2*lift+pad])
    a.plane([dx,dy,146],'top',()=>p.circle(0,0,4.5,ink,ink))
  }
  if(focus==='joint'){
    const bottom=146+lift
    a.block(-80,-56,bottom,160,112,pad,'study')
  }
  const z=146+2*lift+pad
  if(focus!=='joint')a.block(-80,-56,146+lift,160,112,pad,'hatched')
  a.block(-111,-74,z,222,148,11,'hatched')
  if(fins>0)for(let dx=-76;dx<=76;dx+=15) {
    a.block(dx,-73,z+11,5,146,7+66*fins/800,focus==='fins'?'study':'plain')
  }
  for(const dx of [-94,94])for(const dy of [-61,61])a.screw(dx,dy,z+11,7,25*e)
}
function heatProfile(p:Plate,v:Values,q:number,bulk:number,total:number,prior?:{q:number,bulk:number,contact:number}){
  p.line(71,115,71,412,muted,1.8)
  p.line(71,412,510,412,muted,1.8)
  const max=Math.max(10,v.power*total,prior?prior.q*(prior.bulk+prior.contact):0)
  const mag=244/max,Y=(u:number)=>390-u*mag
  if(prior)p.ghost([[74,Y(prior.q*(prior.bulk+prior.contact))],[330,Y(prior.q*prior.contact)],[330,390]])
  p.path([[74,Y(q*total)],[330,Y(q*v.contact)]],iris,5)
  p.path([[330,Y(q*v.contact)],[330,390]],copper,6)
  p.path([[330,390],[509,390]],mint,5)
  for(const point of [[74,Y(q*total)],[330,Y(q*v.contact)],[330,390]] as Point[])p.circle(...point,6,paper,ink,2)
  p.text('Rise above sink',78,61,ink,29,'left')
  p.label('Pad',185,454,iris,25)
  p.label('Joint',331,454,copper,25)
  p.label('Sink',467,454,mint,25)
  p.value('0',48,390,muted,25,'right')
  p.value(fmt(max,1),55,146,muted,23,'right',50)
  p.value('K',50,92,muted,25,'right')
}
export function contactDrawing(p:Plate,v:Values,q:number,bulk:number,total:number,prior?:{q:number,bulk:number,contact:number}){
  const T=v.sink+total*q,e=p.explode
  if(p.diagram)heatProfile(p,v,q,bulk,total,prior)
  else {
    const a=new Axon(p,277,400,1.23-.26*e,[0,0,0],21)
    housing(a,'joint',380,0,v.thickness)
    p.label('Heat flow',39,44,muted,25,'left')
    p.value(fmt(q)+' W',39,86,ink,35,'left')
    const layer=146+37*e+Math.max(4,v.thickness*5)/2
    p.leader(1,a.q(77,-56,layer),[492,165],'Pad','left',85)
    p.text('Layer thickness enlarged',279,507,muted,26)
  }
  const rows=[['Source',fmt(T)+' °C',ink],['Pad drop',fmt(q*bulk)+' K',iris],['Joint drop',fmt(q*v.contact)+' K',accent],['Sink base',fmt(v.sink)+' °C',mint]]
  for(let i=0;i<rows.length;i++){
    p.label(rows[i][0],620,63+i*120,rows[i][2],26,'left')
    p.value(rows[i][1],620,112+i*120,ink,40,'left',307)
  }
}
function fan(p:Plate,t:number,h:number) {
  const a=new Axon(p,190,315,.93,[0,0,64],20)
  p.shadow(...a.q(0,0,-37),129,25)
  // The square frame faces the air gap. The hub and blades move out along its X shaft.
  a.block(-36,-117,-40,67,234,12,'hatched')
  a.block(-19,-114,-28,35,228,228)
  const e=53*p.explode
  a.plane([16,0,86],'right',()=>{
    p.circle(0,0,104,paper,ink,3)
    p.circle(0,0,100,wash,ink,1)
    for(const dx of [-1,1])for(const dy of [-1,1]) p.bolt(dx*96,dy*96,9)
    for(let k=0;k<4;k++)p.at(0,0,tau*k/4,()=>p.box(-5,-99,10,99,paper,ink,0,1.6))
  })
  if(e)a.witness([16,0,86],[16+e,0,86])
  a.plane([17+e,0,86],'right',()=>{
    for(let k=0;k<7;k++)p.at(0,0,h*.19*t+tau*k/7,()=>{
      const c=p.c
      c.beginPath();c.moveTo(4,-17)
      c.bezierCurveTo(30,-32,24,-59,53,-74)
      c.bezierCurveTo(26,-98,-6,-98,-16,-76)
      c.quadraticCurveTo(-22,-54,-8,-18)
      c.closePath()
      c.fillStyle=paper;c.fill();c.strokeStyle=ink;c.lineWidth=2.6;c.stroke()
      for(let i=0;i<=3;i++){
        c.beginPath();c.moveTo(-5+i*3,-25)
        c.quadraticCurveTo(-20+i*4,-86,6+i*4,-89)
        c.lineWidth=1.3;c.stroke()
      }
    })
    p.bearing(0,0,24,h*.19*t,true)
  })
  for(const z of [80,120,160]){
    p.arrow(...a.q(168,0,z),...a.q(224+h*1.38,0,z),'motion',4)
  }
}
export function convectionDrawing(p:Plate,v:Values,q:number,A:number,temp:number,t:number,baseline?:Values){
  if(p.diagram) {
    const x=389,y=378,W=445,H=v.fins/800*192,n=9
    p.box(x,y,W,24,paper,ink,0,2.4)
    for(let i=0;i<n&&v.fins;i++){
      const xx=x+25+i*48
      p.face([[xx,y-H],[xx+18,y-H],[xx+18,y],[xx,y]],paper,4.4)
      if(H>3) p.box(xx+2,y-H*v.efficiency,14,H*v.efficiency,part,undefined,0)
    }
    if(baseline) p.ghost([[x,y-192*baseline.fins/800],[x+W,y-192*baseline.fins/800]])
    p.label('Fin efficiency',62,215,accent,25,'left')
    p.value(fmt(v.efficiency*100)+'%',62,265,ink,41,'left')
    p.text('Exposed base  200 cm²',x+W/2,457,muted,28)
    p.text('Red shows equivalent area',62,332,muted,24,'left',290)
  }else {
    fan(p,t,v.h)
    const a=new Axon(p,692,398,.97-.15*p.explode,[0,0,0],19)
    housing(a,'fins',v.fins,.8)
    p.value('h = '+fmt(v.h)+' W/(m²·K)',192,474,gold,26)
    p.value(fmt(q)+' W',686,480,ink,34)
  }
  p.label('Effective area',58,43,muted,26,'left')
  p.value(fmt(A*1e4)+' cm²',58,91,ink,40,'left')
  p.label('Base temperature',898,43,accent,26,'right')
  p.value(fmt(temp)+' °C',898,91,ink,40,'right')
}
export function exchangeDrawing(p:Plate,v:Values,k:number,w:number,emit:number,absorb:number,t:number){
  if(!p.diagram) {
    const a=new Axon(p,190,350,.87,[0,0,0],19)
    housing(a,'finish',0,v.emissivity)
    a.block(691/a.horizontal[0],-119,0,19,240,241,'hatched')
  } else{
    p.box(65,164,234,215,paper,ink,2,3.5)
    p.box(286,164,13,215,part,ink,0,1.6)
    p.text('Case',173,269,ink,31)
    p.face([[838,128],[858,128],[858,413],[838,413]],paper,5,-.84,2.5)
  }
  p.label('Case',176,49,muted,26)
  p.value(fmt(k)+' K',176,96,ink,35)
  p.label('Surroundings',886,49,muted,26,'right')
  p.value(fmt(w)+' K',886,96,ink,35,'right')
  for (const [y,q,s,color] of [[211,emit,1,copper],[334,absorb,-1,mint]] as const) {
    if(q>0){
      const points:Point[]=Array.from({length:91},(_,i)=>[359+i*4.44,y+Math.sin(i*.39-s*t*15)*Math.min(24,3+Math.sqrt(q)*3)*Math.min(1,i/8,(90-i)/8)])
      p.path(points,color,3)
      const x=s===1?759:359
      p.path([[x-s*16,y-10],[x,y],[x-s*16,y+10]],color,3.4)
    }
    p.value((s>0?'OUT  ':'IN  ')+fmt(q)+' W',552,s===1?155:389,color,28)
  }
  p.value('ε   '+fmt(v.emissivity),193,473,muted,30)
  p.value('NET   '+fmt(emit-absorb)+' W',603,473,accent,35)
}
export function transientDrawing(p:Plate,v:Values,temp:number,end:number,points:Point[],ref:Point[]|null,prior:Point[],error:number){
  const temps=[v.ambient,...points.map(a=>a[1]),...(ref||[]).map(a=>a[1]),...prior.map(a=>a[1])]
  const lo=Math.floor(Math.min(...temps)/5)*5-2,hi=Math.ceil(Math.max(...temps)/5)*5+2
  if(!p.diagram) {
    const a=new Axon(p,193,376,.89-.12*p.explode,[0,0,0],21)
    housing(a,'probe',v.fins,v.emissivity)
  }
  const left=p.diagram?133:477,right=882
  const X=(u:number)=>left+(right-left)*u/v.duration,Y=(z:number)=>390-239*(z-lo)/(hi-lo)
  const map=(list:Point[]):Point[]=>list.map(([a,b])=>[X(a),Y(b)])
  p.label('Case',58,47,muted,25,'left')
  p.value(fmt(temp)+' °C',58,94,ink,42,'left')
  p.label('Elapsed',879,47,muted,25,'right')
  p.value(fmt(end)+' s',879,94,ink,38,'right')
  p.line(left,148,left,390,ink,1.9)
  p.line(left,390,right,390,ink,1.9)
  p.line(left,Y(v.ambient),right,Y(v.ambient),mint,2,[6,8])
  if(prior.length)p.ghost(map(prior))
  p.path(map(points),accent,4)
  if(ref) p.path(map(ref),iris,3.5,undefined,[11,7])
  p.line(X(end),Y(temp),X(end),390,muted,1.8,[4,6])
  p.circle(X(end),Y(temp),7,part,ink,2)
  p.value(fmt(hi)+'°C',left-13,154,muted,25,'right')
  p.value(fmt(lo)+'°C',left-13,386,muted,25,'right')
  p.value('0',left,417,muted,24)
  p.value(fmt(v.duration)+' s',right,417,muted,24,'right')
  p.value('h   '+fmt(v.h)+' W/(m²·K)',217,481,ink,27)
  p.value(ref?'RMS   '+fmt(error,3)+' K':'AIR   '+fmt(v.ambient)+' °C',677,481,ref?iris:mint,29)
}
