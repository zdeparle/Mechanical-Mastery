import { Path2D } from '@napi-rs/canvas'
import { Burin, ink, paper, ivory, shade, sample, tau, type XY } from './rail-engrave'

export const vermilion='#EB4824',oxide='#AC3019',orange='#F34B1C'
/** Deterministic distribution of individual punctures within a surface.
 * Use independent streams so work on one part never changes another. */
export function spacing(seed:number){
  let k=seed
  return ()=>((k=(Math.imul(1664525,k)+1013904223)>>>0)/4294967296)
}
export const origin=(x:number,y:number):XY=>[x,y]
export const aRad=(deg:number)=>deg*tau/360
export const bearing=([x,y]:XY,[X,Y]:XY)=>Math.atan2(Y-y,X-x)
export const around=([x,y]:XY,r:number,a:number):XY=>[x+r*Math.cos(a),y+r*Math.sin(a)]
export const oval=(p:XY,r:number,R:number)=>sample(62,z=>[p[0]+Math.cos(z*tau)*r,p[1]+Math.sin(z*tau)*R])
export const ring=(p:XY,r:number,start:number,end:number,N=72)=>sample(N,t=>around(p,r,start+(end-start)*t))
export const guard=(p:XY,r:number,s:number,a:number,d:number)=>[
  ...ring(p,r,aRad(a),aRad(d),130),...ring(p,s,aRad(d),aRad(a),130)]
export class RoadPen extends Burin{
  /** A short graver cut with more taper at the exit. */
  tip(p:XY,q:XY,w:number,color=ink){
    this.cut(p,q,w,color,.23,.28)
  }
  at([x,y]:XY,angle:number,fn:()=>void){
    const c=this.c
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    fn()
    c.restore()
  }
  shape(path:string,fill=paper,width=1.36,stroke=ink){
    const q=new Path2D(path)
    if(fill!==''){this.c.fillStyle=fill;this.c.fill(q)}
    if(width>0){
      this.c.strokeStyle=stroke
      this.c.lineWidth=width
      this.c.stroke(q)
    }
    return q
  }
  stroke(path:string,width:number,color=ink){this.shape(path,'',width,color)}
  clipped(path:string,draw:()=>void){
    this.c.save();this.c.clip(new Path2D(path));draw();this.c.restore()
  }
  disc(p:XY,r:number,tone=paper,w=1.2,border=ink){
    this.mark(p,r,border)
    if(w<r)this.mark(p,r-w,tone)
  }
  arc(p:XY,r:number,start:number,end:number,w=1,color=ink){
    const c=this.c
    c.beginPath()
    c.arc(...p,r,start,end,start>end)
    c.lineWidth=w
    c.strokeStyle=color
    c.stroke()
  }
  hex(p:XY,r:number,angle=0){
    this.disc(p,r+1.43,ink,.58,paper)
    this.fill(ring(p,r,angle,angle+tau,6),ivory,.74)
    this.disc(p,.53*r,shade,.62)
  }
}
