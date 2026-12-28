import { ink, muted, paper, part, Plate, tau, wash } from './plate'
import type { Color } from './plate'
import type { Point } from './types'
import { radians } from './physics'

export type P3=[number,number,number]
type Material='plain'|'hatched'|'study'|'cut'|'dark'
const add=(a:P3,b:P3):P3=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
const scale=(a:P3,k:number):P3=>[k*a[0],k*a[1],k*a[2]]
const dot=(a:P3,b:P3)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a:P3,b:P3):P3=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const unit=(v:P3):P3=>scale(v,1/Math.hypot(...v))
const sideFill=(m:Material)=>m==='study'?part:m==='dark'?ink:m==='plain'?paper:wash

/** Orthographic engineering drawing. Model X points right, Y rearward, Z up.
 * All views share a camera matrix. Faces are drawn from far to near in assembly order.
 */
export class Axon {
  readonly p:Plate
  readonly eye:P3
  readonly horizontal:P3
  readonly vertical:P3
  constructor(p:Plate,readonly cx=480,readonly cy=303,readonly s=1,readonly origin:P3=[0,0,0],elevation=21) {
    this.p=p
    const a=radians(p.azimuth),e=radians(elevation),u=Math.cos(a),v=Math.sin(a),c=Math.cos(e),d=Math.sin(e)
    this.horizontal=[u,v,0]
    this.vertical=[v*d,-u*d,-c]
    this.eye=[v*c,-u*c,d]
  }
  project(v:P3):Point{
    const r=add(v,scale(this.origin,-1))
    return [this.cx+this.s*dot(r,this.horizontal),this.cy+this.s*dot(r,this.vertical)]
  }
  q(x:number,y:number,z:number):Point{return this.project([x,y,z])}
  line(a:P3,b:P3,color:Color=ink,width=1.5,dash:number[]=[]){
    this.p.line(...this.project(a),...this.project(b),color,width,dash)
  }
  witness(a:P3,b:P3) {
    this.line(a,b,muted,1.35,[7,6])
  }
  face(points:P3[],fill:Color=paper,spacing=0,angle=-1.14,width=2){
    this.p.face(points.map(v=>this.project(v)),fill,spacing,angle,width)
  }
  block(x:number,y:number,z:number,w:number,d:number,h:number,m:Material='plain'){
    if(w<=0||d<=0||h<=0)return
    const X=x+w,Y=y+d,Z=z+h,c=sideFill(m)
    const line=this.p.reduced?2.25:1.9
    this.face([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],m==='dark'?wash:m==='study'?part:paper,m==='cut'?5:0,-.56,line)
    this.face([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],c,m==='dark'?0:4.3,-1.43,line)
    this.face([[x,y,z],[X,y,z],[X,y,Z],[x,y,Z]],c,m==='dark'||m==='plain'?0:m==='study'?5.3:4.8,m==='study'?-1.14:1.31,line)
    if(h>7&&w>15)this.line([x+1,y,Z-2.7],[X-1,y,Z-2.7],m==='dark'?paper:ink,1)
    if(w>20&&h>12)this.line([x+1,y,z+2.3],[X-1,y,z+2.3],m==='dark'?paper:muted,.9)
  }
  /** Local coordinates on the front, top or right face, e.g. a roller with its shaft. */
  plane(o:P3,kind:'front'|'top'|'right',fn:()=>void) {
    const x:P3=kind==='right'?[0,1,0]:[1,0,0]
    const y:P3=kind==='top'?[0,-1,0]:[0,0,-1]
    this.planeAxes(o,x,y,fn)
  }
  planeAxes(o:P3,x:P3,y:P3,fn:()=>void) {
    const c=this.p.c
    c.save()
    c.transform(this.s*dot(x,this.horizontal),this.s*dot(x,this.vertical),this.s*dot(y,this.horizontal),this.s*dot(y,this.vertical),...this.project(o))
    fn()
    c.restore()
  }
  /** Circular cylinder on an arbitrary axis. The envelope joins the projected
   * tangent points. Ruling follows generators on the visible half of the sleeve. */
  tube(a:P3,b:P3,r:number,m:Material='plain',outline=1.9) {
    if(r<=0)return
    if(dot(a,this.eye)>dot(b,this.eye))[a,b]=[b,a]
    const run=add(b,scale(a,-1))
    if(Math.hypot(...run)<1e-7)return
    const n=unit(run)
    const side=cross(n,this.eye)
    const x=unit(Math.hypot(...side)<1e-7?cross(n,[0,0,1]):side)
    const y=cross(x,n)
    const c=sideFill(m)
    const a0=add(a,scale(x,r)),a1=add(a,scale(x,-r)),b0=add(b,scale(x,r)),b1=add(b,scale(x,-r))
    this.planeAxes(a,x,y,()=>this.p.circle(0,0,r,c,ink,outline/this.s))
    this.face([a0,b0,b1,a1],c,0,0,0)
    this.line(a0,b0,ink,outline)
    this.line(a1,b1,ink,outline)
    if(!this.p.reduced&&r>4&&m!=='dark') {
      const count=Math.max(5,Math.round(Math.PI*r*this.s/4.5))
      const vec=(u:number)=>add(scale(x,Math.cos(u)*r),scale(y,Math.sin(u)*r))
      for(let i=1;i<count;i++){
        if(m==='plain'&&i/count>.18&&i/count<.64)continue
        const d=vec(Math.PI*i/count)
        this.line(add(a,d),add(b,d),ink,i/count>.8?1.25:.85)
      }
    }
    this.planeAxes(b,x,y,()=>this.p.circle(0,0,r,m==='study'?part:m==='dark'?ink:paper,ink,outline/this.s))
  }
  /** Socket-head fastener centered on its mating hole. Explodes along the bore. */
  screw(x:number,y:number,z:number,r:number,lift=0){
    this.plane([x,y,z],'top',()=>this.p.circle(0,0,r*.58,ink,ink,1))
    if(lift>0){
      this.witness([x,y,z],[x,y,z+lift])
      this.tube([x,y,z+lift*.32],[x,y,z+lift],r*.45,'hatched',1.2)
      if(lift>15&&!this.p.reduced)for(let i=lift*.36;i<lift*.75;i+=3)
        this.line([x-r*.42,y-r*.26,z+i],[x+r*.42,y-r*.26,z+i+1],ink,1)
    }
    this.tube([x,y,z+lift],[x,y,z+lift+r*.76],r,'hatched',1.5)
    this.plane([x,y,z+lift+r*.76],'top',()=>{
      const socket:Point[]=Array.from({length:6},(_,i)=>[Math.cos(i*tau/6)*r*.5,Math.sin(i*tau/6)*r*.5])
      this.p.face(socket,ink,0,0,1)
    })
  }
}
