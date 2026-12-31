import {
  Burin, Lathe, graphite, ink, ivory, limit, mix, mul, paper, rectangle, screw,
  shade, tau
} from './rail-engrave'
import { gimbal } from './rail-carriage'
import type { Layout } from './rail-stand'

const half=Math.PI/2
/** A polished shoulder. The fine circles follow the tool marks left by
 * the lathe. The white break passes consistently across all four shells. */
function polished(t:Lathe,u:number,v:number,r:number){
  const b=t.pen
  const side=t.band(u,v,r)
  b.fill(side,paper,1.53)
  const count=Math.max(2,Math.round((v-u)*.44))
  for(let i=1;i<count;i++){
    const x=mix(u,v,i/count)
    const j=.5+.5*Math.cos(i*2.3)
    const strand=(a:number,z:number,w:number)=>b.line(t.arc(x,r,a,z,28),w)
    strand(-1.54,-1.05-.03*j,.79)
    strand(-.32+j*.081,.22,.76+j*.23)
    strand(.22,.4+j*.03,.55)
    strand(.47+j*.08,1.54,.84+j*.21)
    for(let k=0;k<5;k++){
      const a=-1.014+.033*k
      b.mark(t.p(x,r,a+j*.012),.45-.035*k)
      b.mark(t.p(x,r,-.429+.027*k),.27+.06*k)
    }
  }
  const lines=Math.round(r*Math.PI/2.47)
  for(let i=1;i<lines;i++){
    const a=(i/lines-.5)*Math.PI
    const key=Math.exp(-((a+.68)**2)/.133)
    const bounce=Math.exp(-((a-.5)**2)/.021)
    const dull=limit(.27+.48*(a+.6))
    const dense=Math.exp(-((a-.138)**2)/.044)
    const k=(1-key)*(1-bounce*.87)
    const width=.49+dull*.32+.41*dense
    const penumbra=limit(.4*k+.56*dense+dull*.58)
    const start=mix(u+.65,v-.4,limit(.025+.1*Math.sin(4*i))*(1-k))
    if(penumbra>.09){
      const end=mix(start,v-.42,Math.min(1,penumbra+.15*(i%3)))
      b.cut(t.p(start,r,a),t.p(end,r,a),width,ink,.1,.08)
      if(penumbra<.72)b.cut(t.p(v-.8,r,a),t.p(v-.8-(v-u)*.18*k,r,a),width*.83)
    }
    if(Math.abs(a+.59)<.23){
      b.mark(t.p(v-2.6,r,a),.41)
      if(i%4===0)b.mark(t.p(u+3.6,r,a),.33)
    }
  }
  b.line(t.arc(u+1.6,r),.82,ivory)
  b.line(t.arc(v-2,r),1.05,ivory)
  b.line(side,1.42,ink,true)
  t.disk(v,r,paper,1.46)
}

function collar(t:Lathe,u:number,v:number,r:number,dark=false){
  const b=t.pen
  t.tube(u,v,r,dark?'solid':'bright',dark?ink:paper,1.22)
  if(dark)b.line(t.arc(u+.64,r,-1.33,.45),.61,paper)
  b.line(t.arc(v-.78,r,-1.48,1.45),.61,ivory)
}

/** Pitch-indexed gripping ribs. Their visible spacing closes toward the
 * silhouette. Each rib shares a dark root with its two neighbours. */
function knurl(t:Lathe,u:number,v:number,r:number,teeth:number){
  const b=t.pen,pitch=tau/teeth
  const side=t.band(u,v,r)
  b.fill(side,ink,1.81)
  for(let k=0;k<teeth/2;k++){
    const a=-half+(k+.5)*pitch
    const y=Math.sin(a)
    const bright=limit(.61-.35*y-.51*Math.exp(-((a-.09)**2)/.09))
    const p=(x:number,h:number)=>t.p(x,r,a+pitch*h)
    const width=(v-u)
    b.fill([p(u+1.7,-.29),p(v-1,-.29),p(v-1,.21),p(u+1.7,.21)],bright>.56?graphite:ink,.27)
    b.edge(p(u+1.46,-.31),p(v-2.1,-.31),.65+bright*.95,ivory)
    b.edge(p(u+1.46,-.31),p(u+2,.13),.86,paper)
    b.cut(p(u+3.9,-.087),p(u+width*.47,-.087),.51+bright*.43,paper)
    b.cut(p(v-2.6,-.081),p(v-4.6,-.081),.61,paper)
    if(bright>.5)b.cut(p(u+.5*width,.23),p(v-1,.23),.59,shade)
    if(Math.abs(y)<.43)b.mark(p(u+.61*width,-.22),.49,ink)
  }
  b.line(side,1.64,ink,true)
  b.line(t.arc(u+1.16,r),.71,ivory)
  b.line(t.arc(v-1.45,r),.66,paper)
  t.disk(v,r,ink,1.43)
}

function graduation(t:Lathe,u:number,v:number,r:number){
  polished(t,u,v,r)
  for(let i=0;i<28;i++){
    const a=(i+.5)*tau/56-half
    t.pen.edge(t.p(v-1,r,a),t.p(i%4===0?u+1:u+5.5,r,a),1.12)
  }
  t.pen.line(t.arc(u+2,r),.63,graphite)
}

function glass(t:Lathe){
  const b=t.pen
  // The visible entrance pupil lies behind the first lens surface.
  // Successive ellipses open into a crescent at lower right.
  const U=203,R=62
  t.disk(U,R,ivory,1.42)
  b.confine(t.oval(U,R),()=>{
    const rings=24
    const center=(f:number)=>U-11.1*(1-f*f)
    t.disk(center(0),13.1,ink,1.43)
    for(let k=0;k<=rings;k++){
      const f=k/rings,r=mix(13.1,R,f)+.14*Math.sin(f*tau*5),x=center(f)
      const key=2.91-f*.41
      const glint=limit(1-Math.abs(f-.72)*3.58)
      const gap=.331*Math.sqrt(glint)
      const weight=mix(1.58,.97,f)
      const curve=(a:number,z:number,width:number)=>b.line(t.arc(x,r,a,z),width,ink)
      curve(key+gap,Math.PI+1.84,weight+.27)
      curve(Math.PI+1.84,tau+.68,weight+.24)
      curve(.68,key-gap,weight*.89)
      if(glint>0){
        if(k%3===1)curve(key-gap*.79,key-gap*.3,.62)
        if(k%4===0)curve(key+gap*.5,key+gap*.87,.82)
        for(let i=0;i<3;i++){
          b.mark(t.p(x,r,key-gap+.04*(i+1)),.58-.085*i,ink)
          b.mark(t.p(x,r,key+gap-.032*(i+1)),.49-.1*i,ink)
        }
      }
    }
    for(let k=0;k<128;k++){
      const a=tau*k/128
      const stop=limit(.7-.41*Math.sin(a)+.21*Math.cos(k*.66))
      if(a>1.32&&a<3.26)continue
      const r=mix(20,35,stop)
      b.cut(t.p(center(.47),r,a),t.p(center(.66),49,a),.44+.35*stop,ink,.1,.22)
    }
    b.line(t.arc(U-1.65,57.7,1.43,2.67),1.38,ivory)
    b.line(t.arc(U-1.65,56.8,1.64,2.61),.89,ink)
  })
}

function front(t:Lathe,u:number,r:number){
  const b=t.pen
  const entrance=85
  t.disk(u,r,paper,1.9)
  t.ring(u,r-2.1,.83)
  for(let i=0;i<196;i++){
    const a=tau*i/196
    b.cut(t.p(u,r-2.8,a),t.p(u,r-5.62,a),i%4===0?.92:.57)
  }
  t.ring(u,r-6.8,.75)
  t.disk(u,entrance+2.1,ink,.92)
  t.ring(u,entrance+1,.83,paper)
  const field=t.oval(u,entrance)
  b.confine(field,()=>{
    // All internal steps are seen through the same mouth. The front
    // lip masks the left edge of the element farther down the barrel.
    for(let i=0;i<95;i++){
      const a=half+(i+.5)*Math.PI/95
      b.cut(t.p(u,entrance-.1,a),t.p(u-10,entrance,a),.62+(i%3===0?.28:0),paper)
    }
    for(const [z,q,h] of [
      [223,84.5,1],[219,82,.67],[214.3,79.3,.84],[211,77.4,.93],[207.5,73.4,.87],[204,68.6,.68]
    ]){
      t.disk(z,q,ink,.74)
      t.ring(z,q-.72,h,shade)
      b.line(t.arc(z,q-2,1.7,3.67),.53,paper)
    }
    t.disk(204,66.5,paper,.67)
    t.disk(204,64,ink,.82)
    for(let i=0;i<144;i++){
      const a=i*tau/144
      b.cut(t.p(204,66.5,a),t.p(204,64,a),.74,ink)
    }
    glass(t)
  })
  t.ring(u,entrance+.23,.86)
}

export function lens(b:Burin,d:Layout){
  const {B}=gimbal(d)
  const t=new Lathe(b,B.center,B.x)
  polished(t,23,41.5,69.5)
  collar(t,41.5,48,72.2,true)
  polished(t,48,63,74)
  collar(t,63,66.5,74.8)
  knurl(t,66.5,90,78,94)
  collar(t,90,94.5,78.6)
  polished(t,94.5,121,81.2)
  knurl(t,121,147.5,89,112)
  collar(t,147.5,151,89.6)
  graduation(t,151,165.5,90)
  knurl(t,165.5,185,93.2,114)
  polished(t,185,224,94.7)
  collar(t,224,231,95.5)
  front(t,231,95.5)
  const P=B.side(-72)
  b.slab(rectangle(P,-1,-9,22,22,2),mul(B.z,9),paper,1.36)
  b.line(rectangle(P,1,-7,18,18,1.6),.63,graphite,true)
  screw(b,P(10,2),B.out(),5.5,3.1)
}
