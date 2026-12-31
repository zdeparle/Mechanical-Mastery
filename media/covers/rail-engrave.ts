/**
 * Engraving tools for the Night shoot cover. All coordinates below are
 * original construction lines. One orthographic table, with the pan head
 * free to turn around the vertical. Positive z recedes, positive h rises.
 */
import type { SKRSContext2D } from '@napi-rs/canvas'

export type XY=[number,number]
export type Plane=(u:number,v:number)=>XY
export type Stroke=string
export type Surface='bright'|'satin'|'lined'|'black'|'knurl'|'solid'
export const tau=2*Math.PI
const elevation=9.4*Math.PI/180
export const paper='#faf7ef',ink='#191a18',ivory='#fffdf6',shade='#e9e5da',graphite='#413f39'
export const add=(a:XY,b:XY,s=1):XY=>[a[0]+b[0]*s,a[1]+b[1]*s]
export const mul=([x,y]:XY,s:number):XY=>[x*s,y*s]
export const diff=(a:XY,b:XY):XY=>[a[0]-b[0],a[1]-b[1]]
export const turn=([x,y]:XY):XY=>[-y,x]
export const norm=([x,y]:XY)=>Math.hypot(x,y)
export const unit=(a:XY)=>mul(a,1/norm(a))
export const mix=(a:number,b:number,p:number)=>a+(b-a)*p
export const blend=(a:XY,b:XY,p:number):XY=>[mix(a[0],b[0],p),mix(a[1],b[1],p)]
export const limit=(f:number)=>Math.max(0,Math.min(1,f))
export const coords=(o:XY,u:XY,v:XY):Plane=>(x,y)=>add(add(o,u,x),v,y)
export const sample=(n:number,fn:(t:number,i:number)=>XY)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
export const chain=(plane:Plane,q:XY[])=>q.map(([u,v])=>plane(u,v))
export const curve=(plane:Plane,x:number,y:number,r:number,a=0,b=tau,n=48)=>
  sample(n,t=>plane(x+r*Math.cos(mix(a,b,t)),y+r*Math.sin(mix(a,b,t))))
export const rectangle=(plane:Plane,x:number,y:number,w:number,d:number,r=0)=>{
  const U=x+w,V=y+d
  return chain(plane,r?[[x+r,y],[U-r,y],[U,y+r],[U,V-r],[U-r,V],[x+r,V],[x,V-r],[x,y+r]]:
    [[x,y],[U,y],[U,V],[x,V]])
}
export const roundrect=(plane:Plane,x:number,y:number,w:number,h:number,r:number)=>{
  const R=Math.min(r,w/2,h/2)
  return ([[x+w-R,y+R],[x+w-R,y+h-R],[x+R,y+h-R],[x+R,y+R]] as XY[]).
    flatMap(([u,v],i)=>curve(plane,u,v,R,(i-1)*tau/4,i*tau/4,6))
}

export class Axon{
  x:XY
  z:XY
  h:XY=[0,-Math.cos(elevation)]
  constructor(public center:XY,azimuth:number){
    const yaw=azimuth*Math.PI/180,s=Math.sin(yaw),c=Math.cos(yaw)
    this.x=[c,Math.sin(elevation)*s]
    this.z=[s,-Math.sin(elevation)*c]
  }
  p=(x:number,z:number,h:number)=>add(add(add(this.center,this.x,x),this.z,z),this.h,h)
  top=(h:number):Plane=>(x,z)=>this.p(x,z,h)
  side=(z:number):Plane=>(x,h)=>this.p(x,z,h)
  end=(x:number):Plane=>(z,h)=>this.p(x,z,h)
  out():XY{return mul(this.z,-1)}
}

type Grain='stipple'|'clean'|'dusk'
type Cut=(t:number)=>number
type Edge=(face:XY[],a:XY,b:XY,i:number)=>void

/** Every cut follows a surface. Small differences in taper and spacing
 * distinguish recessed regions, polished edges and exposed machining. */
export class Burin{
  constructor(public c:SKRSContext2D){
    c.lineCap='round'
    c.lineJoin='round'
  }
  private path(pts:XY[],closed=false){
    const c=this.c
    c.beginPath()
    c.moveTo(...pts[0])
    for(let i=1;i<pts.length;i++)c.lineTo(...pts[i])
    if(closed)c.closePath()
  }
  line(pts:XY[],width=1,color=ink,closed=false){
    if(width<=0||pts.length<2)return
    this.path(pts,closed)
    const c=this.c
    c.lineWidth=width
    c.strokeStyle=color
    c.stroke()
  }
  edge(a:XY,b:XY,width=1,color=ink){this.line([a,b],width,color)}
  /** A graver enters lightly, opens a narrow trough and lifts out. */
  cut(a:XY,b:XY,width:number,color=ink,inset=.1,outset=.14){
    const d=diff(b,a)
    if(norm(d)<.1)return
    const n=mul(unit(turn(d)),width*.5)
    const p=blend(a,b,inset),q=blend(a,b,1-outset)
    this.fill([a,add(p,n),add(q,n),b,add(q,n,-1),add(p,n,-1)],color)
  }
  mark([x,y]:XY,r=.5,color=ink){
    const c=this.c
    c.beginPath()
    c.arc(x,y,r,0,tau)
    c.fillStyle=color
    c.fill()
  }
  fill(pts:XY[],color=paper,width=0,tone=ink){
    this.path(pts,true)
    const c=this.c
    c.fillStyle=color
    c.fill()
    if(width>0){
      c.lineWidth=width
      c.strokeStyle=tone
      c.stroke()
    }
  }
  confine(pts:XY[],draw:()=>void){
    this.c.save()
    this.path(pts,true)
    this.c.clip()
    draw()
    this.c.restore()
  }
  /** Parallel cuts measured in the face's projected normal direction. */
  hatch(q:XY[],dir:XY,pitch:number,width:number|Cut,color=ink,margin=0){
    const d=unit(dir),n=turn(d)
    let a=Infinity,b=-Infinity,A=Infinity,B=-Infinity
    for(const [x,y] of q){
      const u=x*d[0]+y*d[1],v=x*n[0]+y*n[1]
      a=Math.min(a,u);b=Math.max(b,u);A=Math.min(A,v);B=Math.max(B,v)
    }
    const N=Math.ceil((B-A)/pitch)
    this.confine(q,()=>{
      for(let i=0;i<N;i++){
        const t=(i+.5)/N,w=typeof width==='number'?width:width(t)
        if(w<.08)continue
        const g=mul(n,mix(A,B,t)+.07*Math.sin(4.1*i))
        this.edge(add(g,d,a+margin),add(g,d,b-margin),w*(1+.045*Math.cos(i*3.85)),color)
      }
    })
  }
  /** Sparse stipple only inside the plane in shadow. A repeatable
   * placement keeps changes to one part from disturbing the others. */
  stipple(q:XY[],count:number,falloff:(x:number,y:number)=>number=()=>1,r=.45,tone=ink){
    let L=Infinity,R=-Infinity,T=Infinity,B=-Infinity
    for(const [x,y] of q){L=Math.min(x,L);R=Math.max(x,R);T=Math.min(y,T);B=Math.max(y,B)}
    let seed=(Math.round(L*71+T*327)+1661)>>>0
    const f=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    this.confine(q,()=>{
      for(let i=0;i<count;i++){
        const x=f(),y=f()
        if(f()<falloff(x,y))this.mark([mix(L,R,x),mix(T,B,y)],r*(.58+.74*f()),tone)
      }
    })
  }
  /** Front face and its visible returns. Recesses are drawn separately. */
  returnFaces(pts:XY[],vector:XY,fn:Edge){
    let winding=0
    const next=(i:number)=>pts[(i+1)%pts.length]
    for(let i=0;i<pts.length;i++)winding+=pts[i][0]*next(i)[1]-next(i)[0]*pts[i][1]
    for(let i=0;i<pts.length;i++){
      const a=pts[i],b=next(i)
      const cross=(b[1]-a[1])*vector[0]-(b[0]-a[0])*vector[1]
      if(winding*cross>1e-5)fn([a,b,add(b,vector),add(a,vector)],a,b,i)
    }
  }
  slab(pts:XY[],vector:XY,front=paper,strength=1.5,bright=false){
    const rear=pts.map(p=>add(p,vector))
    this.fill(rear,ink,strength)
    const lit=new Set<number>()
    this.returnFaces(pts,vector,(face,a,b,i)=>{
      lit.add(i)
      const s=Math.abs((b[1]-a[1])/norm(diff(b,a)))
      const light=s<.42||bright
      this.fill(face,light?paper:shade,norm(diff(a,b))>5?.81:0)
      this.edge(add(a,vector),add(b,vector),Math.max(1,strength-.19))
      if(norm(diff(a,b))>4)this.hatch(face,vector,light?3:2.36,light?.84:1.34)
      this.edge(add(a,unit(vector),1.4),add(b,unit(vector),1.4),.74,ivory)
    })
    for(const i of lit){
      const prev=(i+pts.length-1)%pts.length,next=(i+1)%pts.length
      if(!lit.has(prev))this.edge(pts[i],add(pts[i],vector),strength)
      if(!lit.has(next))this.edge(pts[next],add(pts[next],vector),strength)
    }
    this.fill(pts,front,strength)
  }
  block(B:Axon,x:number,z:number,h:number,w:number,d:number,t:number,r=2,grain:Grain='stipple'){
    const Q=rectangle(B.top(h+t),x,z,w,d,Math.min(r,w/3,d/3))
    this.slab(Q,mul(B.h,-t),grain==='dusk'?shade:paper,t>9?1.9:1.35)
    const P=rectangle(B.top(h+t),x+1.5,z+1.5,w-3,d-3,Math.max(0,r-1.3))
    if(grain==='dusk')this.hatch(Q,B.x,2.3,.92)
    if(grain!=='clean'){
      this.stipple(Q,Math.max(12,w*d*.025),(u,v)=>.28+.6*u**2+.5*(1-v)**5,.41,graphite)
    }
    if(t>=4&&w>16&&d>12)this.line(P,.72,ivory,true)
    return Q
  }
}

/** True orthographic turned parts. A seam on the near half is located
 * by its azimuth about the workpiece, never by equal screen-space steps. */
export class Lathe {
  dir:XY
  normal:XY
  flat:number
  constructor(public pen:Burin,public origin:XY,public axis:XY){
    this.dir=unit(axis)
    this.normal=turn(this.dir)
    this.flat=Math.sqrt(Math.max(0,1-norm(axis)**2))
  }
  at=(u:number)=>add(this.origin,this.axis,u)
  face=(u:number):Plane=>coords(this.at(u),mul(this.dir,-this.flat),this.normal)
  p=(u:number,r:number,t:number)=>add(add(this.at(u),this.dir,-r*this.flat*Math.cos(t)),this.normal,r*Math.sin(t))
  arc=(u:number,r:number,a=-Math.PI/2,b=Math.PI/2,n=Math.max(25,Math.ceil((b-a)*Math.sqrt(r)*2.3)))=>
    sample(n,t=>this.p(u,r,mix(a,b,t)))
  oval=(u:number,r:number)=>this.arc(u,r,0,tau)
  band=(u:number,v:number,r:number,R=r)=>[...this.arc(u,r),...this.arc(v,R).reverse()]
  disk(u:number,r:number,fill=paper,width=1.35,tone=ink){
    this.pen.fill(this.oval(u,r),fill,width,tone)
  }
  ring(u:number,r:number,w=1,color=ink){
    this.pen.line(this.oval(u,r),w,color,true)
  }
  tube(u:number,v:number,r:number,surface:Surface='satin',cap=paper,w=1.4){
    const b=this.pen,dark=surface==='solid'||surface==='black'
    const side=this.band(u,v,r)
    b.fill(side,dark?ink:paper,w)
    const height=norm(this.axis)*(v-u)
    if(surface==='knurl'||surface==='black'||surface==='satin'){
      const count=Math.max(10,Math.round(Math.PI*r/(surface==='knurl'?3:2.65)))
      for(let i=1;i<count;i++){
        const t=(i/count-.5)*Math.PI
        const bright=limit(.94-1.66*Math.abs(.285-i/count))
        const g=surface==='knurl'?1.25:dark?.3+bright*.84:1.7-bright*1.43
        b.edge(this.p(u,r,t),this.p(v,r,t),g,dark?paper:ink)
      }
    }
    if(surface==='lined'||surface==='bright'){
      const count=Math.max(2,Math.round(height/1.95))
      for(let i=1;i<count;i++){
        b.line(this.arc(mix(u,v,i/count),r,-1.53,.28),surface==='bright'?.48:.75)
        b.line(this.arc(mix(u,v,i/count),r,.28,1.48),1.2)
      }
      b.edge(this.p(u,r,-.64),this.p(v,r,-.64),1.54,paper)
    }
    if(height>4){
      for(const t of [.46,1.39])b.edge(this.p(u,r,t),this.p(v,r,t),.75,dark?paper:ink)
      b.line(this.arc(v-1/norm(this.axis),r),.8,dark?ink:ivory)
    }
    b.line(side,w,ink,true)
    this.disk(v,r,cap,w)
  }
  socket(u:number,r:number){
    const b=this.pen
    this.ring(u,r*1.35,.75)
    const P=(v:number,k:number)=>sample(6,t=>this.p(v,r*k,t*tau+Math.PI/6))
    b.fill(P(u,1),ink,.68)
    b.line(P(u-.7,.81).slice(0,4),.65,paper)
  }
}

/** Captive cap screw with lip, stamped washer and recessed hex. */
export function screw(b:Burin,start:XY,axis:XY,r:number,length:number,washer=false){
  const t=new Lathe(b,start,axis)
  if(washer)t.tube(0,1.6,r*1.16,'solid',paper,1)
  t.tube(washer?1.6:0,length,r,r>7?'knurl':'satin',paper,r>7?1.42:.89)
  if(r>=6)t.ring(length,.85*r,.54,graphite)
  t.socket(length,r*.46)
}
