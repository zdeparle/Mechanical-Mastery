import type { DrawOptions, Point } from './types'
import { range } from './physics'

export type Color = string | CanvasGradient
type Role = 'load' | 'reaction' | 'motion' | 'internal'
export const paper='#FAF7EF',ink='#191A18',muted='#595B57',slate='#777873',wash='#E8E4D9',
  part='#EB4824',accent='#AC3019',copper=accent,mint='#00655C',gold='#815218',iris='#4B5185'
// Named for their uses in diagrams, so no values need to be inverted for a dark surround.
export const dark=ink, light=ink
const roleColor = {load:copper,reaction:mint,motion:gold,internal:iris}
export const tau=Math.PI*2

/** Drawing space is 960 × 540. The surrounding sheet scales without distorting angles. */
export class Plate {
  readonly c: CanvasRenderingContext2D
  readonly diagram: boolean
  readonly reduced: boolean
  readonly scale: number
  readonly width: number
  readonly height: number
  readonly explode: number
  readonly azimuth: number
  constructor(ctx:CanvasRenderingContext2D,w:number,h:number,options:DrawOptions) {
    this.diagram=options.view==='diagram'
    this.reduced=Boolean(options.reduced)
    this.explode=this.diagram?0:range(options.explode??0)
    this.azimuth=range(options.azimuth??24,12,45)
    this.width=w
    this.height=h
    this.scale=Math.min(w/960,h/540)
    this.c=ctx
    ctx.lineCap='round'
    ctx.lineJoin='round'
    ctx.fillStyle=paper
    ctx.fillRect(0,0,w,h)
    ctx.translate((w-960*this.scale)/2,(h-540*this.scale)/2)
    ctx.scale(this.scale,this.scale)
    if(!this.reduced&&!this.diagram){
      ctx.fillStyle='#191A182B'
      ctx.beginPath()
      for(let i=28;i<960;i+=32)for(let j=17;j<540;j+=32)ctx.rect(i,j,1.7,1.7)
      ctx.fill()
    }
  }
  gradient(x:number,y:number,X:number,Y:number,...stops:string[]) {
    const g=this.c.createLinearGradient(x,y,X,Y)
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
    return g
  }
  steel(x:number,y:number,len:number,vertical=false) {
    return this.gradient(x,y,x+(vertical?len:0),y+(vertical?0:len),wash,paper,paper,'#c8c6bf',paper)
  }
  graphite(x:number,y:number,len:number,vertical=false) {
    return this.gradient(x,y,x+(vertical?len:0),y+(vertical?0:len),'#c4c0b6',wash,'#b9b6ae')
  }
  brass(x:number,y:number,len:number,vertical=false) {
    return this.gradient(x,y,x+(vertical?len:0),y+(vertical?0:len),part,'#f26a46',part)
  }
  at(x:number,y:number,angle:number,fn:()=>void) {
    this.c.save()
    this.c.translate(x,y)
    this.c.rotate(angle)
    fn()
    this.c.restore()
  }
  alpha(a:number,fn:()=>void) {
    this.c.save()
    this.c.globalAlpha*=a
    fn()
    this.c.restore()
  }
  path(points:Point[],stroke:Color,width=3,fill?:Color,dash:number[]=[]){
    if (!points.length) return
    const c=this.c
    c.beginPath()
    c.moveTo(...points[0])
    for(let i=1;i<points.length;i++) c.lineTo(...points[i])
    if (fill) {c.closePath(); c.fillStyle=fill; c.fill()}
    if (width>0) {c.strokeStyle=stroke;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])}
  }
  line(x:number,y:number,X:number,Y:number,color:Color=muted,width=2,dash:number[]=[]){
    this.path([[x,y],[X,Y]],color,width,undefined,dash)
  }
  box(x:number,y:number,w:number,h:number,fill:Color,stroke?:Color,r=0,lw=2) {
    if (w<=0 || h<=0) return
    const c=this.c
    c.beginPath()
    if (r>0) c.roundRect(x,y,w,h,Math.min(r,w/2,h/2))
    else c.rect(x,y,w,h)
    c.fillStyle=fill
    c.fill()
    if (stroke) {c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
  }
  circle(x:number,y:number,r:number,fill:Color,stroke?:Color,lw=2,ry=r) {
    if (r<=0 || ry<=0) return
    const c=this.c
    c.beginPath()
    c.ellipse(x,y,r,ry,0,0,tau)
    c.fillStyle=fill
    c.fill()
    if (stroke) {c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
  }
  arc(x:number,y:number,r:number,start:number,end:number,color:Color,width=3,dash:number[]=[]) {
    const c=this.c
    c.beginPath()
    c.arc(x,y,r,start,end,end<start)
    c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash);c.stroke();c.setLineDash([])
  }
  /** Parallel ruling clipped to the face; spacing is stable for a given view scale. */
  hatch(points:Point[],spacing=5,angle=-Math.PI/3,color:Color=ink,width=1) {
    if (this.reduced || points.length<3 || spacing<=0)return
    const x=points.map(v=>v[0]),y=points.map(v=>v[1])
    const X=(Math.min(...x)+Math.max(...x))/2,Y=(Math.min(...y)+Math.max(...y))/2
    const radius=Math.hypot(Math.max(...x)-Math.min(...x),Math.max(...y)-Math.min(...y))/2+3
    const c=this.c
    c.save()
    this.path(points,ink,0)
    c.closePath()
    c.clip()
    c.translate(X,Y)
    c.rotate(angle)
    c.beginPath()
    for(let a=-Math.floor(radius/spacing)*spacing;a<=radius;a+=spacing) {
      c.moveTo(-radius,a)
      c.lineTo(radius,a)
    }
    c.lineWidth=width
    c.strokeStyle=color
    c.stroke()
    c.restore()
  }
  face(points:Point[],fill:Color=paper,spacing=0,angle=-1.06,width=2,stroke:Color=ink) {
    this.path(points,stroke,0,fill)
    if(spacing>0)this.hatch(points,spacing,angle,stroke,.85)
    this.path([...points,points[0]],stroke,width)
  }
  /** A soft engraved contact shadow, only where a part meets a surface. */
  shadow(x:number,y:number,w:number,h:number,strength=.65) {
    if(this.diagram||this.reduced)return
    const c=this.c
    c.save()
    c.translate(x,y);c.scale(w,h)
    const gradient=c.createRadialGradient(0,0,0,0,0,1)
    gradient.addColorStop(0,'rgba(25,26,24,'+strength*.36+')')
    gradient.addColorStop(.55,'rgba(25,26,24,'+strength*.17+')')
    gradient.addColorStop(1,'rgba(25,26,24,0)')
    this.circle(0,0,1,gradient)
    c.restore()
  }
  text(label:string,x:number,y:number,color:Color=ink,size=32,align:CanvasTextAlign='center',maxWidth=940,mono=false) {
    const c=this.c
    c.fillStyle=color
    c.font=(mono?'500 ':'550 ')+size+(mono?'px "IBM Plex Mono", monospace':'px "Inter Variable", Inter, "Helvetica Neue", sans-serif')
    c.textAlign=align
    c.textBaseline='middle'
    c.fillText(label,x,y,maxWidth)
  }
  value(label:string,x:number,y:number,color:Color=ink,size=34,align:CanvasTextAlign='center',maxWidth=940) {
    this.text(label,x,y,color,size,align,maxWidth,true)
  }
  label(label:string,x:number,y:number,color:Color=muted,size=26,align:CanvasTextAlign='center',maxWidth=940) {
    this.text(label.toUpperCase(),x,y,color,size,align,maxWidth,true)
  }
  tag(label:string,x:number,y:number,color:Color=ink,size=28,maxWidth=350) {
    const c=this.c
    c.font='550 '+size+'px "Inter Variable", Inter, "Helvetica Neue", sans-serif'
    const w=Math.min(maxWidth,c.measureText(label).width)+18
    this.box(x-w/2,y-size*.66,w,size*1.32,paper)
    this.text(label,x,y+.5,color,size,'center',maxWidth)
  }
  /** A leader terminates at a real attachment, referenced by the same number in the key. */
  leader(n:number,point:Point,badge:Point,label:string,side:'left'|'right'='right',maxWidth=260){
    this.path([point,badge],paper,5)
    this.path([point,badge],accent,2)
    this.circle(...point,5,part,paper,2)
    this.circle(...badge,19,paper,accent,2.5)
    this.value(String(n),...badge,accent,26)
    if(label)this.text(label,badge[0]+(side==='right'?31:-31),badge[1],ink,28,side==='right'?'left':'right',maxWidth)
  }
  /** Filled applied, open reaction, dashed motion and twin internal markers. */
  arrow(x:number,y:number,X:number,Y:number,role:Role='load',width=4.5) {
    const len=Math.hypot(X-x,Y-y)
    if(len<.1) return
    const color=roleColor[role]
    const head=Math.min(width*4+2,len*.5),half=head*.5
    this.at(x,y,Math.atan2(Y-y,X-x),()=>{
      this.line(0,0,len-(role==='load'?head*.6:0),0,color,width,role==='motion'?[13,10]:[])
      this.path([[len-head,-half],[len,0],[len-head,half]],color,width*.86,role==='load'?color:undefined)
      if(role==='internal') this.path([[len-head*1.9,-half],[len-head*.9,0],[len-head*1.9,half]],color,width*.75)
    })
  }
  spin(x:number,y:number,r:number,start:number,end:number,role:Role='motion',width=4) {
    const color=roleColor[role]
    this.arc(x,y,r,start,end,color,width,role==='motion'?[14,8]:[])
    this.at(x+Math.cos(end)*r,y+Math.sin(end)*r,end+(end>start?1:-1)*Math.PI/2,()=>{
      this.path([[-16,-9],[0,0],[-16,9]],color,width,role==='load'?color:undefined)
      if(role==='internal') this.path([[-29,-9],[-13,0],[-29,9]],color,width*.75)
    })
  }
  dim(x:number,y:number,X:number,Y:number,label:string,color:Color=ink) {
    const len=Math.hypot(X-x,Y-y)
    if(len<.01) return
    this.at(x,y,Math.atan2(Y-y,X-x),()=>{
      this.line(0,0,len,0,color,1.65)
      for (const a of [0,len]) this.line(a,-10,a,10,color,1.65)
      if (len>80) {
        this.path([[13,-5],[0,0],[13,5]],color,2.4)
        this.path([[len-13,-5],[len,0],[len-13,5]],color,2.4)
      }
      if (label) this.tag(label,len/2,len<115?-26:0,color,28)
    })
  }
  foot(x:number,y:number,roller=false,s=1) {
    this.at(x,y,0,()=>{
      this.c.scale(s,s)
      this.face([[0,0],[-34,45],[34,45]],paper,this.diagram?0:5,-1.25,3)
      this.circle(0,0,10,paper,ink,3)
      if(roller) for(const a of [-18,18]) this.circle(a,56,9,paper,ink,3)
      const b=roller?68:48
      this.line(-42,b,42,b,ink,4)
      for(let a=-30;a<42;a+=14) this.line(a,b+2,a-11,b+13,muted,2)
    })
  }
  bolt(x:number,y:number,r=10,angle=0) {
    this.circle(x,y,r+1,ink,ink,1.3)
    this.circle(x,y-1,r*.91,paper,ink,1)
    this.at(x,y-1,angle,()=>{
      const pts:Point[]=Array.from({length:6},(_,i)=>[Math.cos(i*tau/6)*r*.49,Math.sin(i*tau/6)*r*.49])
      this.path(pts,ink,.8,ink)
    })
  }
  bearing(x:number,y:number,r:number,rotation=0,mark=false) {
    this.circle(x,y,r,paper,ink,2.4)
    this.circle(x,y,r*.87,paper,ink,1.25)
    this.circle(x,y,r*.69,ink,ink,1.5)
    this.circle(x,y,r*.60,paper,ink,1.5)
    this.arc(x,y,r*.76,.15,2.18,ink,1.5)
    this.arc(x,y,r*.79,.25,1.98,ink,1)
    this.at(x,y,rotation,()=>{
      if(mark)this.line(0,-r*.68,0,-r*.95,part,Math.max(3,r*.16))
      this.bolt(0,0,r*.39)
    })
  }
  track(x:number,y:number,w:number,h=26) {
    this.box(x,y,w,h,paper,ink,2,2.6)
    this.box(x+2,y+h*.43,w-4,h*.28,wash,ink,0,1.3)
    this.line(x+1,y+h*.81,x+w-1,y+h*.81,muted,1)
    for(let i=x+16;i<x+w-12;i+=52) this.circle(i,y+h*.58,2.3,ink)
  }
  /** Oblique section when a full orthographic assembly would obscure the front face. */
  prism(x:number,y:number,w:number,h:number,d:number,face:Color,roof:Color,side:Color,line:Color=ink) {
    if(w<=0||h<=0)return
    const dx=d*.8,dy=-d*.55
    if(d){
      this.face([[x,y],[x+dx,y+dy],[x+w+dx,y+dy],[x+w,y]],roof)
      this.face([[x+w,y],[x+w+dx,y+dy],[x+w+dx,y+h+dy],[x+w,y+h]],side,4.6,-1.25)
    }
    this.box(x,y,w,h,face,line,1)
  }
  ghost(points:Point[]) {
    this.path(points,muted,2.4,undefined,[8,9])
  }
}
