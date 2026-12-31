/**
 * Original Mechanical Mastery object studies. These drawings start from
 * mechanical profiles, without raster templates, sample textures or fonts.
 * The page itself stays transparent. Only the projected solids, their
 * tooling marks and the small contact shadows receive ink.
 */
import { Canvas, createCanvas, Path2D, type SKRSContext2D } from '@napi-rs/canvas'

export type P=[number,number]
export type Paint=string | ReturnType<SKRSContext2D['createLinearGradient']>
export const tau=Math.PI*2,rad=Math.PI/180
export const ink='#191A18',dark='#100F0D',graphite='#4F504B',mid='#9F9D94',wash='#E8E3D9',paper='#FAF7EF',ivory='#FFFDF6'
export const red='#EB4824',oxide='#AC3019',redLight='#FE7753',redShade='#73200E'
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t
export const cap=(x:number)=>Math.max(0,Math.min(1,x))
export const add=(v:P,q:P,f=1):P=>[v[0]+q[0]*f,v[1]+q[1]*f]
export const minus=(v:P,w:P):P=>[v[0]-w[0],v[1]-w[1]]
export const mul=(v:P,n:number):P=>[v[0]*n,v[1]*n]
export const mag=([x,y]:P)=>Math.hypot(x,y)
export const unit=(v:P)=>mul(v,1/(mag(v)||1))
export const normal=([x,y]:P):P=>[-y,x]
export const dot=(v:P,q:P)=>v[0]*q[0]+v[1]*q[1]
export const turn=([x,y]:P,a:number):P=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]
export const polar=(r:number,a:number):P=>[r*Math.cos(a),r*Math.sin(a)]
export const between=(v:P,q:P,f:number):P=>[lerp(v[0],q[0],f),lerp(v[1],q[1],f)]
export const samples=(n:number,fn:(t:number,i:number)=>P)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
export const arc=(at:P,r:number,a:number,b:number,n=50)=>samples(n,t=>add(at,polar(r,lerp(a,b,t))))
export const disk=(x:number,y:number,r:number)=>{const q=new Path2D();q.arc(x,y,r,0,tau);q.closePath();return q}
export const oval=(x:number,y:number,rx:number,ry:number,theta=0)=>{
  const q=new Path2D();q.ellipse(x,y,rx,ry,theta,0,tau);q.closePath();return q
}
export const poly=(points:P[],closed=true)=>{
  const r=new Path2D()
  if(points.length){
    r.moveTo(...points[0])
    for(let i=1;i<points.length;i++)r.lineTo(...points[i])
    if(closed)r.closePath()
  }
  return r
}
export const quad=(x:number,y:number,w:number,h:number,r=0)=>{
  const q=new Path2D()
  if(r>0)q.roundRect(x,y,w,h,r)
  else q.rect(x,y,w,h)
  return q
}

/** A separate, reproducible seed on each machined face. */
export function series(seed:number){
  let n=seed>>>0
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
}

export class Burin {
  readonly c:SKRSContext2D
  constructor(readonly page:Canvas){
    this.c=page.getContext('2d')
    this.c.lineCap='round'
    this.c.lineJoin='round'
  }
  save(fn:()=>void){this.c.save();try{fn()}finally{this.c.restore()}}
  at(x:number,y:number,fn:()=>void,angle=0){
    this.save(()=>{this.c.translate(x,y);if(angle)this.c.rotate(angle);fn()})
  }
  opacity(a:number,fn:()=>void){
    if(a>0)this.save(()=>{this.c.globalAlpha*=cap(a);fn()})
  }
  clip(path:Path2D,fn:()=>void){this.save(()=>{this.c.clip(path);fn()})}
  gradient(a:P,b:P,stops:(string|[number,string])[]){
    const g=this.c.createLinearGradient(...a,...b)
    stops.forEach((s,i)=>typeof s==='string'?g.addColorStop(i/(stops.length-1),s):g.addColorStop(...s))
    return g
  }
  fill(path:Path2D,fill:Paint,weight=0,line:Paint=ink){
    this.c.fillStyle=fill
    this.c.fill(path)
    if(weight>0)this.stroke(path,weight,line)
  }
  stroke(path:Path2D,weight=2,paint:Paint=ink){
    if(weight<=0)return
    const c=this.c
    c.strokeStyle=paint;c.lineWidth=weight;c.stroke(path)
  }
  lines(q:P[],weight=2,paint:Paint=ink){this.stroke(poly(q,false),weight,paint)}
  line(a:P,b:P,weight=2,paint:Paint=ink){this.lines([a,b],weight,paint)}
  circle(x:number,y:number,r:number,fill:Paint,weight=0,color:Paint=ink){
    if(r>0)this.fill(disk(x,y,r),fill,weight,color)
  }
  ring(x:number,y:number,r:number,weight=2,color:Paint=ink,a=0,b=tau){
    const q=new Path2D()
    q.arc(x,y,r,a,b,b<a)
    this.stroke(q,weight,color)
  }
  cut(a:P,b:P,w=2,line:Paint=ink,inset=.14,end=.17){
    if(w<=0)return
    const t=minus(b,a)
    if(mag(t)<.2)return
    const n=mul(unit(normal(t)),w*.5)
    const aa=between(a,b,inset),bb=between(a,b,1-end)
    this.fill(poly([a,add(aa,n),add(bb,n),b,add(bb,n,-1),add(aa,n,-1)]),line)
  }
  /** Lines run across the actual face and end on its contour. */
  hatch(path:Path2D,angle:number,spacing:number,weight:number|((t:number)=>number),tone:Paint=ink){
    const d=polar(1,angle),n=normal(d),[x,y,X,Y]=path.getBounds()
    const extent:P[]=[[x,y],[x,Y],[X,Y],[X,y]]
    const lows=extent.map(p=>dot(d,p)),heights=extent.map(p=>dot(n,p))
    const a=Math.min(...lows)-1,b=Math.max(...lows)+1,h=Math.min(...heights),top=Math.max(...heights)
    const N=Math.ceil((top-h)/spacing)
    this.clip(path,()=>{
      for(let i=0;i<N;i++){
        const t=(i+.5+.045*Math.sin(i*7.03))/N
        const base=mul(n,lerp(h,top,t))
        const width=typeof weight==='function'?weight(t):weight
        this.line(add(base,d,a),add(base,d,b),width*(1+.054*Math.sin(i*4.7)),tone)
      }
    })
  }
  /** Stipple density is determined by a geometric shading function. */
  grain(path:Path2D,count:number,seed:number,density:(x:number,y:number)=>number,r=1.1,color:Paint=ink){
    const [x,y,X,Y]=path.getBounds(),random=series(seed)
    this.clip(path,()=>{
      for(let i=0;i<count;i++){
        const u=lerp(x,X,random()),v=lerp(y,Y,random())
        if(random()<density(u,v))this.circle(u,v,r*(.58+.7*random()),color)
      }
    })
  }
  /** Shadow as a short rubbed line and a dappled falloff on the table. */
  ground(x:number,y:number,rx:number,ry:number,angle:number,seed:number,strength=1){
    const random=series(seed)
    this.at(x,y,()=>{
      const n=Math.ceil(rx*ry*.28)
      const ellipse=oval(0,0,rx*.77,ry*.56)
      this.opacity(.072*strength,()=>this.fill(ellipse,ink))
      this.opacity(.12*strength,()=>this.fill(oval(0,0,rx*.58,ry*.37),ink))
      for(let i=0;i<n;i++){
        const a=tau*random(),r=Math.sqrt(random())
        const u=Math.cos(a)*r,v=Math.sin(a)*r
        if(random()>Math.min(1,(1-r)**1.6*2.7)*strength)continue
        const X=u*rx,Y=v*ry
        const d=(.6+1.12*random())*(1.31-.58*r)
        this.cut([X-d*1.1,Y+d*.43],[X+d*1.1,Y-d*.43],d*1.33)
      }
      for(let i=0;i<85;i++){
        const a=(random()-.5)*1.2,b=(random()-.5)*.71,u=a*rx,v=b*ry
        const len=(5+15*random())*(1-Math.abs(a))
        this.cut([u,v],[u+len,v-len*.29],1.73*strength,ink)
      }
    },angle)
  }
}

/** Orthographic projection. In the subject's front plane x runs right
 * and y down, and z increases toward the observer. A change in z is
 * equivalent to translating by 'forward' before this affine transform.
 */
export class Face {
  readonly xx:number;readonly yx:number;readonly yy:number
  readonly xz:number;readonly yz:number
  readonly forward:P
  constructor(readonly azimuth:number,readonly elevation:number){
    const a=rad*azimuth,b=rad*elevation
    this.xx=Math.cos(a)
    this.yx=-Math.sin(a)*Math.sin(b)
    this.yy=Math.cos(b)
    this.xz=Math.sin(a)
    this.yz=this.xx*Math.sin(b)
    this.forward=[Math.tan(a),Math.tan(b)/this.xx]
  }
  apply(p:Burin,x:number,y:number,fn:()=>void){
    p.at(x,y,()=>{
      p.c.transform(this.xx,this.yx,0,this.yy,0,0)
      fn()
    })
  }
  toScreen([x,y]:P,z=0):P{return [x*this.xx+z*this.xz,x*this.yx+y*this.yy+z*this.yz]}
}

/** A lathe-turned step. The observer sees the near half of the barrel.
 * The generator marks cross it from one shoulder to the other.
 */
export function cylinder(p:Burin,axis:P,r:number,fill:Paint=paper,edge=4.6,darkness=.55){
  const theta=Math.atan2(axis[1],axis[0]),a=theta+Math.PI*.5,b=a+Math.PI
  const outline=poly([...arc([0,0],r,a,b,104),...arc(axis,r,b,a,104)])
  const dir=unit(axis),tangent=normal(dir)
  p.fill(outline,p.gradient(mul(tangent,r),mul(tangent,-r),[mid,'#B6B4AC',wash,paper,wash,mid,graphite]),edge)
  p.clip(outline,()=>{
    const N=Math.max(10,Math.ceil(Math.PI*r/6.65))
    for(let i=0;i<=N;i++){
      const t=i/N,q=polar(r,lerp(a,b,t))
      const v=cap(.88-.86*t+.18*Math.cos(t*6.5))
      const w=1.08+(darkness+v)*1.62
      p.cut(q,add(q,axis),w,ink,.01,.04)
    }
    p.ring(...mul(axis,.09),r,2.8,ink)
    p.ring(...mul(axis,.87),r,1.65,ivory)
  })
  p.circle(...axis,r,fill,edge)
}

/** Enlarge first for the fine hatch, then crop once on the alpha channel.
 * Four transparent pixels around the extreme ink keep CSS resampling safe.
 */
export function plate(width:number,height:number,paint:(p:Burin)=>void,scale=2){
  const canvas=createCanvas(Math.ceil(width*scale),Math.ceil(height*scale))
  const p=new Burin(canvas)
  p.c.scale(scale,scale)
  paint(p)
  return canvas
}
export function trim(input:Canvas,width:number){
  const w=input.width,h=input.height,d=input.getContext('2d').getImageData(0,0,w,h).data
  let x=w,y=h,X=-1,Y=-1
  for(let row=0;row<h;row++)for(let col=0;col<w;col++){
    if(d[4*(row*w+col)+3]>0){
      x=Math.min(x,col);X=Math.max(X,col);y=Math.min(y,row);Y=Math.max(Y,row)
    }
  }
  if(X<=x||Y<=y)throw Error('No marks on plate.')
  if(x<2||y<2||X>=w-2||Y>=h-2)throw Error('Insufficient border on engraving.')
  const W=X-x+1,H=Y-y+1
  const height=Math.round((width-8)*H/W)+8
  const out=createCanvas(width,height),c=out.getContext('2d')
  c.imageSmoothingEnabled=true
  c.imageSmoothingQuality='high'
  c.drawImage(input,x,y,W,H,4,4,width-8,height-8)
  return out
}
