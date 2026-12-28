/**
 * Side elevation of the cinema carriage. Dimensions in millimetres, y positive
 * down on paper. See studio/cine.ts for the matching camera, lens & sled.
 * The inset rerenders the same moving wheel and beam at a larger scale.
 */
import { beam } from '../rail/model'
import type { RailOptions } from '../rail/draw'
import { accent, ink, muted, paper, part, tau, wash } from './plate'
import type { Point } from './types'

export type CameraOptions = RailOptions & {
  /** Separation from 0 (running) to 1 (lifted clear of the supports). */
  explode?: number
  /** Remove the camera's weight and lift the carriage before rotation. */
  lift?: number
  /** Angle around the long axis in radians while the rail is unloaded. */
  rotation?: number
  /** Show a cross cut at this position in metres from the pin. */
  section?: number
  /** Fraction of the half-depth measured up from the neutral axis. */
  probe?: number
  transparent?: boolean
  dots?: boolean
  loupe?: boolean
  leaders?: boolean
  /** Leave space for a custom loading overlay. */
  carriageOnly?: boolean
}

const chalk='#FFFEF8', tint='#D4D0C5'
const clamp=(x:number,min=0,max=1)=>Math.max(min,Math.min(max,x))

class Etching {
  constructor(readonly c:CanvasRenderingContext2D) {}
  at(x:number,y:number,scale:number,draw:()=>void) {
    const c=this.c
    c.save()
    c.translate(x,y)
    c.scale(scale,scale)
    draw()
    c.restore()
  }
  pen(weight:number,color=ink) {
    this.c.lineWidth=weight
    this.c.strokeStyle=color
    this.c.stroke()
  }
  wash(fill:string,weight=1.5,stroke=ink) {
    this.c.fillStyle=fill
    this.c.fill()
    if(weight>0)this.pen(weight,stroke)
  }
  box(x:number,y:number,w:number,h:number,r=0,fill=paper,lw=1.5,stroke=ink) {
    const c=this.c
    if(!(w>0&&h>0))return
    c.beginPath()
    if(r)c.roundRect(x,y,w,h,Math.min(r,w/2,h/2))
    else c.rect(x,y,w,h)
    this.wash(fill,lw,stroke)
  }
  dot(x:number,y:number,r:number,fill=paper,lw=1.3,ry=r,stroke=ink) {
    if(!(r>0&&ry>0))return
    this.c.beginPath()
    this.c.ellipse(x,y,r,ry,0,0,tau)
    this.wash(fill,lw,stroke)
  }
  trace(pts:Point[]) {
    const c=this.c
    c.beginPath()
    c.moveTo(...pts[0])
    for(let i=1;i<pts.length;i++)c.lineTo(...pts[i])
  }
  poly(pts:Point[],fill=paper,lw=1.5){
    this.trace(pts)
    this.c.closePath()
    this.wash(fill,lw)
  }
  line(x:number,y:number,X:number,Y:number,lw=1.2,color=ink) {
    this.c.beginPath()
    this.c.moveTo(x,y)
    this.c.lineTo(X,Y)
    this.pen(lw,color)
  }
  /** Cut fine rulings at the boundary of the current filled face. */
  hatch(x:number,y:number,w:number,h:number,step=2.8,lean=0,lw=.75,col=ink){
    const c=this.c
    c.save()
    c.clip()
    c.beginPath()
    const dx=h*lean
    for(let u=x-Math.abs(dx);u<=x+w+Math.abs(dx);u+=step){
      c.moveTo(u,y)
      c.lineTo(u+dx,y+h)
    }
    this.pen(lw,col)
    c.restore()
  }
  arc(x:number,y:number,r:number,start:number,end:number,lw=1,color=ink) {
    const c=this.c
    c.beginPath()
    c.arc(x,y,r,start,end)
    this.pen(lw,color)
  }
  lineOfDots(x:number,y:number,len:number,dy=0,col=ink,r=.43,spacing=2.45) {
    const c=this.c
    c.beginPath()
    for(let i=0;i<len;i+=spacing){
      c.moveTo(x+i+r,y+dy*i)
      c.arc(x+i,y+dy*i,r,0,tau)
    }
    c.fillStyle=col
    c.fill()
  }
  socket(x:number,y:number,r:number,a=.17){
    this.dot(x,y,r,ink,.65)
    this.dot(x-.08*r,y-.1*r,r*.83,paper,.5)
    this.poly(Array.from({length:6},(_,i)=>[x+Math.cos(a+i*tau/6)*r*.53,y+Math.sin(a+i*tau/6)*r*.53]),ink,0)
    this.arc(x,y,r*.66,0,2,.58)
  }
  /** Knurling in elevation. Denser strokes turn the edge into shade. */
  drum(x:number,y:number,w:number,h:number,r=1.5,grain=2.5){
    this.box(x-w/2,y,w,h,r,paper,1.4)
    this.hatch(x-w/2+.9,y+1,w-1.5,h-2,grain,-.05,.78)
    for(const a of [-1,1]){
      for(let i=.15;i<.86;i+=.18){
        this.line(x+a*(w/2-1.2-i*w*.15),y+1.6,x+a*(w/2-1.2-i*w*.15),y+h-1.3,.84)
      }
    }
    this.line(x-w*.24,y+1,x+w*.2,y+1,.9,chalk)
    this.line(x-w*.43,y+h-1,x+w*.43,y+h-1,.8)
  }
  guide(x:number,y:number,X:number,Y:number){
    this.c.setLineDash([4.6,5.4])
    this.line(x,y,X,Y,1.5,muted)
    this.c.setLineDash([])
  }
}

/** A pair of profiled pedestals, with a rocker on the left and rollers on the right. */
function pedestal(p:Etching,x:number,seat:number,roller:boolean){
  p.at(x,0,1,()=>{
    const ground=165
    const base=ground-20
    // A tapered stippled contact shadow. The pattern remains fixed as the carriage moves.
    const c=p.c
    c.beginPath()
    for(let i=1;i<1150;i++){
      const u=(i*.61803398875)%1
      const v=(i*.41421356237)%1
      const X=(u-.45)*253
      const bound= Math.max(0,1-(X-16)**2/126**2)
      const Y=ground-6+(v-.5)*39*bound
      const size=.7+.42*((i*.267949)%1)
      c.rect(X,Y,size,size*.82)
    }
    c.fillStyle='#191A1895'
    c.fill()
    p.box(-91,base+14,182,6,2,ink,1)
    p.box(-94,base,188,18,3,paper,2.2)
    p.hatch(-93,base+3,186,13,2.8,.01,.96)
    p.line(-92,base+15.8,92,base+15.8,1.1)
    p.poly([[-94,base+1],[-84,base-12],[84,base-12],[94,base+1]],paper,1.65)
    for(let i=0;i<4;i++)p.lineOfDots(-54.4+i%2,base-8+2.3*i,116,0,muted)
    for(const side of [-1,1]){
      for(const rear of [true,false]){
        const x=side*(rear?72:78),y=base+(rear?-19:-9)
        p.dot(x,y+9,13,ink,1,3)
        p.drum(x,y,22,9,2,2.8)
        p.dot(x,y,10.8,paper,.95,2.3)
        p.dot(x,y,5.1,ink,0,1.2)
      }
    }
    const pivot=55
    // Rear cheeks carry the cross shaft. Two gussets tie each cheek to its sole.
    p.poly([[-38,base-7],[-29,pivot],[29,pivot],[38,base-7]],wash,2)
    p.hatch(-36,pivot,72,base-pivot,2.65,.31,1)
    for(const side of [-1,1]){
      c.save()
      c.scale(side,1)
      p.poly([[23,pivot+8],[33,pivot+18],[59,base-6],[27,base-6]],tint,1.5)
      p.hatch(25,pivot+8,36,base-pivot,2.3,-.1,1)
      p.poly([[23,pivot+8],[31,pivot+9],[62,base-6],[51,base-6]],paper,1.7)
      p.line(29,pivot+14,58,base-10,.65)
      p.line(25,pivot+14,51,base-11,.6)
      c.restore()
    }
    const cap=20
    p.box(-16,seat+4,32,29,1,ink,1.4)
    for(let i=6;i<28;i+=2.8)p.line(-15,seat+i,15,seat+i,1.2,paper)
    p.box(-28,seat,56,5,1,ink,1.4)
    p.line(-27,seat+1,27,seat+1,1,paper)
    if(roller) {
      p.box(-31,cap+21,62,8,1,ink,1.2)
      for(const u of [-16,16]){
        p.dot(u,cap+13.5,7.5,paper,1.5)
        p.dot(u,cap+13.5,3,ink,.85)
      }
    } else {
      p.poly([[-21,cap+6],[-16,pivot+1],[16,pivot+1],[21,cap+6]],paper,1.7)
      p.hatch(-20,cap+8,41,pivot-cap,2.7,.22,.85)
    }
    p.box(-32.5,cap,65,6,1,paper,1.5)
    p.hatch(-32,cap+1,64,4,2.7,-.42,.72)
    p.box(-44,pivot-13,88,26,3,ink,1.7)
    p.box(-40,pivot-17,80,34,6,paper,1.6)
    for(const s of [-1,1]){
      c.save()
      c.scale(s,1)
      p.box(31,pivot-15,9,30,1,ink,.6)
      p.line(33,pivot-13,33,pivot+13,1.35,paper)
      p.box(38,pivot-11,11,22,2,paper,1.7)
      for(let i=0;i<5;i++)p.line(40,pivot+1+i*1.85,47,pivot+1+i*1.85,.75)
      p.line(41,pivot-8,46,pivot-8,.87)
      c.restore()
    }
    p.poly([[-25,base-6],[-21,pivot-4],[-15,pivot-12],[15,pivot-12],[21,pivot-4],[25,base-6]],paper,2)
    p.hatch(-22,pivot+8,45,base-pivot-14,3.3,0,1)
    for(const s of [-1,1]){
      p.line(s*19,pivot+2,s*21,base-10,1)
      p.line(s*17,pivot+6,s*18,base-9,.85)
    }
    p.line(-15,pivot-8,15,pivot-8,.9)
    p.lineOfDots(-16,pivot+4,32)
    p.dot(0,pivot,17,paper,1.8)
    p.dot(0,pivot,14.6,paper,.9)
    p.arc(0,pivot,12,.1,2.45,1.2)
    p.socket(0,pivot,9.2)
  })
}

/** Side tools for the camera body. Knurled rings and rotating head graduations. */
function dial(p:Etching,x:number,y:number,r:number) {
  p.at(x,y,r/20,()=>{
    p.dot(1,1,20.2,ink,1.2)
    p.dot(0,0,20,paper,1.1)
    for(let i=0;i<36;i++){
      const a=i*tau/36,X=Math.cos(a),Y=Math.sin(a)
      p.line(X*16.6,Y*16.6,X*19.3,Y*19.3,i%3===0?1.35:.73)
    }
    p.dot(0,0,16,paper,1.25)
    p.dot(0,0,13.8,ink,.75)
    p.dot(0,0,10,paper,1)
    p.arc(0,0,8.6,0,2.2,1)
    p.socket(0,0,6.8)
    p.line(0,-13,0,-11,.92,paper)
  })
}

function handle(p:Etching){
  const c=p.c
  for(const x of [-68,43]){
    p.box(x-14,-144,28,9,2,paper,1.6)
    p.hatch(x-13,-143,26,7,2.3,0,.8)
    p.drum(x,-150,27,8)
    p.drum(x,-174,16.5,25,1.8,2.54)
  }
  const shape:Point[]=[[-82,-163],[-82,-176],[-72,-188],[50,-188],[60,-177],[60,-162],[37,-162],[36,-167],[33,-169],[-55,-169],[-58,-167],[-59,-162],[-80,-162]]
  p.poly(shape,paper,1.9)
  c.save()
  c.clip()
  p.line(-77,-186,55,-186,.8)
  p.line(-77,-184,55,-184,.55)
  for(const x of [-82,34]){
    for(let i=x;i<x+26;i+=2.6)p.line(i,-187,i-3,-158,.73)
  }
  for(let i=-76;i<55;i+=3)p.line(i,-173,i,-169,.63)
  c.restore()
  for(let i=0;i<8;i++){
    const x=-69.2+16.5*i
    p.dot(x,-177.75,6.55,paper,.65)
    p.dot(x,-177.75,5.08,ink,.74)
    p.arc(x+.3,-178.5,4.4,.45,2,.62,paper)
  }
}

/** The silhouette follows the lens mount, iris, focus rings and hood. */
function lens(p:Etching,extension:number) {
  p.at(80+extension,-64,1,()=>{
    const profile=(x:number,w:number,r:number,ribs=0,slope=0,fill=paper)=>{
      const R=r+slope
      p.poly([[x,-r+1.2],[x+1,-r],[x+w-1,-R],[x+w,-R+1.1],[x+w,R-1.1],[x+w-1,R],[x+1,r],[x,r-1.2]],fill,1.55)
      const c=p.c
      c.save()
      c.clip()
      // Shadow bands wrap the underside. A white band is reserved above the
      // center line to make the turned surface read even in monochrome.
      p.poly([[x,r*.28],[x+w,R*.28],[x+w,R],[x,r]],'#E5E1D7',0)
      p.poly([[x,r*.65],[x+w,R*.65],[x+w,R],[x,r]],'#ABA89E',0)
      p.poly([[x,r*.84],[x+w,R*.84],[x+w,R],[x,r]],'#55544F',0)
      p.poly([[x,-r*.56],[x+w,-R*.56],[x+w,-R*.16],[x,-r*.16]],chalk,0)
      if(ribs){
        // Parallel grooves on a circular barrel foreshorten at the silhouette.
        c.beginPath()
        for(let j=0;j<=ribs/2;j++){
          const s=Math.cos(j*tau/ribs)
          c.moveTo(x+1.7,s*r)
          c.lineTo(x+w-1.3,s*R)
        }
        p.pen(1.18)
        for(const j of [.09,.18,.73,.86]){
          p.line(x+w*j,-R,x+w*j,R,j>.7?.63:.7)
        }
        for(const y of [-.87,-.17,.62]){
          p.line(x+2,y*r,x+w-2,y*R,.9,paper)
        }
        for(const z of [x+w*.17,x+w*.46,x+w*.84]){
          p.line(z,r*.27,z+.2,r*.74,1.58)
          p.line(z,-r*.51,z,-r*.15,.85,paper)
        }
        for(let n=0;n<8;n++)p.lineOfDots(x+2+n%2,-r*.51+n*2.85,w-3.2,0,ink,.33,2.4)
      }else{
        for(let j=0;j<20;j++){
          const y=Math.cos((j+1)*.063)
          p.line(x+1.2,r*y,x+w-1.1,R*y,j<9?.81:.62)
        }
        for(let j=0;j<7;j++){
          p.line(x+.7,-r+1.9*j+1,x+w-.8,-R+1.9*j+1,.57)
        }
        for(let j=0;j<8;j++){
          const s=(j-3)*.073
          p.lineOfDots(x+1+j%2,r*s,w-2,s*slope/w,ink,.39,2.23)
        }
      }
      p.line(x+w-1.9,-R,x+w-1.9,R,.75)
      p.line(x+1.45,-r+1,x+1.45,r,.66)
      c.restore()
    }
    profile(-4,12,46,0,3)
    profile(6,12,51)
    profile(17,78,55)
    profile(18,11,57,84)
    profile(31,4,56.5)
    profile(37,24,60,122)
    profile(63,12,56,0,1.5)
    // Focus engravings are indexed at the barrel datum.
    for(let n=-11;n<12;n++){
      const y=53*Math.sin(n*.117)
      p.line(64.5,y,n%4===0?72:69,y,.85)
    }
    profile(75,14,62,118)
    profile(89,27,62,0,2)
    profile(114,5,64)
    p.box(117,-62,1.7,124,.3,ink,.3)
  })
}

function body(p:Etching,x:number,y:number,separation:number){
  p.at(x-2,y,1.46,()=>{
    if(separation>0){
      for(const Y of [-88,-40])p.guide(53,Y,80+separation,Y)
    }
    handle(p)
    // Cooling fins and the battery, hidden behind the cage.
    p.box(-142,-106,39,83,5,paper,1.8)
    p.hatch(-141,-105,34,80,3.4,.01,.75)
    p.box(-147,-91,7,51,2,wash,1.4)
    for(let i=-88;i<-41;i+=3)p.line(-146,i,-141,i,.75)
    p.box(-132,-117,29,106,4,paper,1.65)
    p.box(-129,-112,8,94,2,paper,1)
    for(let i=0;i<12;i++)p.box(-127,-109+i*7.35,4.8,4.3,1,ink,.3)
    p.box(-119,-111,8,91,1,wash,.95)
    for(let i=-108;i<-23;i+=3.1)p.line(-118,i,-112,i,.8)
    p.box(-116,-128,175,128,4,wash,1.9)
    p.box(-103,-138,158,11,2,paper,1.5)
    p.hatch(-101,-137,154,8,2.65,-.03,.66)
    p.box(-106,-132,166,11,2,paper,1.4)
    p.hatch(-104,-129,162,6,2.5,0,.72)
    p.box(-103,-8,162,8,1,paper,1.4)
    p.hatch(-101,-7,159,6,2.3,0,.8)
    // A relieved base and the mounting plate mate with the leveling head.
    p.box(-37,-9,72,9,1.4,ink,.8)
    p.line(-32,-2,32,-2,.85,paper)
    for(const k of [-26,26])p.socket(k,-4.5,2.8)
    p.box(-115,-121,176,112,5,paper,1.6)
    for(const x of [-109,51]){
      p.box(x-7,-123,14,114,3,paper,1.45)
      p.hatch(x-6,-121,12,110,2.4,0,.56)
      for(let j=0;j<6;j++){
        const y=-21-18*j
        p.dot(x,y,5.6,paper,1)
        if(j===0||j===5)p.socket(x,y,4.2)
        else p.dot(x,y,3.6,ink,.55)
      }
    }
    p.box(-101,-121,148,111,7,wash,1.7)
    p.box(-98,-118,142,105,6,paper,1.25)
    p.box(-94,-113,86,95,4,paper,1.1)
    // Fine slots on the heat-spreader face.
    for(let j=-91;j<-10;j+=3.3){
      p.line(j,-111,j,-20,.94)
      p.line(j+1.2,-68+6*Math.sin(.115*j),j+1.2,-21,.61)
    }
    for(let j=0;j<6;j++)p.lineOfDots(-92+j%2,-37+j*2.4,83,0,ink,.51,2.82)
    for(let j=0;j<4;j++)p.lineOfDots(-92+j%2,-111+j*2.1,83,0,ink,.41,2.4)
    p.box(-79,-39,37,15,2,ink,.8)
    p.box(-76,-36.4,31,10,1,paper,.7)
    for(let j=-73;j<-46;j+=3)p.line(j,-34,j,-28,1.28)
    for(const X of [-88,-15])for(const Y of [-107,-24]){
      p.dot(X,Y,4,paper,.99)
      p.socket(X,Y,2.8)
    }
    for(const X of [-80,-25]){
      p.dot(X,-92,7.3,paper,.83)
      p.socket(X,-92,4.9)
    }
    dial(p,16,-43,21.7)
    dial(p,7,-98,11.4)
    p.box(-4,-83,34,12,2,wash,1)
    for(const j of [2,12,22]){
      p.dot(j,-77,3.2,paper,.8)
      p.dot(j,-77,1.7,ink,0)
    }
    for(const X of [-94,37])for(const Y of [-113,-19])p.socket(X,Y,3.8)
    for(let i=-64;i<-22;i+=2.7)p.line(41,i,42.8,i,.67)
    p.socket(31,-98,5.7)
    // Flange and split clamp.
    p.box(58,-123,15,118,2,paper,1.5)
    p.hatch(60,-121,11,115,2.7,-.2,.87)
    p.box(72,-118,6,108,1,ink,.95)
    p.line(75,-116,75,-12,.9,paper)
    p.box(60,-71,14,16,1,paper,1.4)
    p.socket(66,-63,4.45)
    lens(p,separation)
  })
}

/** The narrow internal running band touches either the 40 mm face or 10 mm edge. */
function wheel(p:Etching,x:number,y:number,a:number) {
  p.at(x,y,1,()=>{
    p.dot(0,0,24,ink,.8)
    p.dot(.2,-.4,22.7,paper,.74)
    p.dot(0,0,20.95,paper,.68)
    p.arc(0,0,18.7,.26,2.61,2.82,tint)
    for(let i=0;i<39;i++){
      const theta=.28+i*.067
      p.line(18.4*Math.cos(theta-.017),18.4*Math.sin(theta-.017),19.3*Math.cos(theta+.01),19.3*Math.sin(theta+.01),.21)
    }
    for(let i=0;i<77;i++){
      const theta=a+i*tau/77,u=Math.cos(theta),v=Math.sin(theta)
      p.line(21.4*u,21.4*v,22.34*u,22.34*v,.48)
    }
    p.arc(0,0,19.6,-2,-.25,.55)
    p.arc(0,0,19.2,.12,2.9,1.05)
    p.arc(0,0,18.1,.39,2.72,.67)
    p.dot(0,0,16,ink,.45)
    p.dot(0,0,14.75,paper,.42)
    p.arc(0,0,13.8,-2.86,-.23,.62)
    p.dot(0,0,12.6,wash,.93)
    p.dot(0,0,10.9,paper,.59)
    p.dot(0,0,9,ink,.41)
    p.dot(0,-.1,7.9,paper,.55)
    p.socket(0,0,5.7,.15)
    const u=Math.cos(a),v=Math.sin(a)
    p.line(u*16.7,v*16.7,u*19.2,v*19.2,1.5)
  })
}

function bogie(p:Etching,x:number,y:number,angle:number,bodyBase:number,trim:number,exploded:number) {
  const c=p.c
  const a=x/24
  p.at(x,y,1,()=>{
    c.rotate(angle)
    p.box(-119,-37.5,238,17,2.8,ink,1.45)
    p.box(-115,-36,230,13,1.8,paper,1.2)
    p.hatch(-114,-35,228,11,2.2,.03,.79)
    p.box(-123.5,-46,247,14,2.7,paper,1.63)
    p.hatch(-122,-42,244,8,2.78,0,.91)
    p.line(-121,-44,121,-44,.87)
    p.box(-56,-53,112,8,1.5,paper,1.3)
    p.hatch(-54,-52,109,6,2.8,.08,.74)
    p.box(-44,-57,88,5,1,wash,1.2)
    for(const u of [-108,108]){
      p.box(u-4,-59,8,13,1,paper,1.3)
      for(let j=0;j<5;j++)p.line(u-4,-56+j*2,u+4,-55+j*2,.56)
      p.drum(u,-65,18,6.8,.95,1.89)
      p.dot(u,-65,8.9,paper,.69,1.22)
      p.box(u-10,-48,20,3,1,wash,.87)
      p.box(u-10,-41,20,20,6,ink,1.2)
      p.dot(u,-24,23.75,ink,.45)
      wheel(p,u,-24,a)
    }
    for(const u of [-52,52])p.socket(u,-29,4.7)
    p.box(-8,-46.5,16,14.7,1.4,part,1.45)
    p.line(0,-44,0,-34,2.45,paper)
  })
  const level=y-70-trim
  p.at(x,level,1,()=>{
    p.drum(0,4,77,11+trim,1,3.1)
    for(let j=0;j<trim-1;j+=3)p.line(-39,12+j,39,12+j,.91)
    p.box(-44,0,88,5,1.3,paper,1.45)
    p.hatch(-43,1,86,3,2.8,-.21,.8)
    if(exploded>0){
      for(const dx of [-24,24]){
        p.guide(dx,0,dx,bodyBase-level)
        p.dot(dx,0,4,ink,.71,1.8)
        p.at(dx,-60*exploded,1,()=>{
          p.box(-2.7,0,5.4,17,.55,paper,1.22)
          for(let j=0;j<=13;j+=2)p.line(-2.8,j+2,2.8,j+3,.82)
          p.drum(0,-6,9.5,6.6,.94,1.86)
          p.dot(0,-6,4.5,paper,.63,.89)
        })
      }
    }
  })
}

function rail(p:Etching,y:(x:number)=>number,h:number,w:number,reverse:boolean){
  const stations=Array.from({length:245},(_,i)=>-110+5*i)
  const top=stations.map((x):Point=>[x,y(x)-h/2])
  const depth=w*.145
  const dx=.08*w
  const under=stations.map((x):Point=>[x,y(x)+h/2])
  p.poly([...top,...top.map(([a,b]):Point=>[a+dx,b-depth]).reverse()],'#FA7953',1.72)
  p.poly([[1110,y(1110)-h/2],[1110+dx,y(1110)-h/2-depth],[1110+dx,y(1110)+h/2-depth],[1110,y(1110)+h/2]],accent,1.75)
  p.poly([...top,...under.reverse()],part,1.9)
  p.c.save()
  p.c.clip()
  // All strokes follow the local surface. Only deformation is magnified.
  p.c.beginPath()
  for(let u=-118;u<1112+h;u+=4.35){
    const point=clamp(u,-110,1110)
    p.c.moveTo(u,y(point)-h/2-1)
    p.c.lineTo(u-h*.72-3,y(point)+h/2+3)
  }
  p.pen(.77,'#6E170B')
  p.c.restore()
  const X=reverse?1087:-87
  p.dot(X,y(X),2.45,paper,.7)
  p.trace(top.map(([u,v]):Point=>[u,v+1.1]))
  p.pen(.75,'#FFB28D')
}

function badge(p:Etching,n:number,from:Point,to:Point,size:number){
  const [x,y]=to
  p.line(...from,...to,5,paper)
  p.line(...from,...to,2.15,accent)
  p.dot(...from,4.4,part,1.65,4.4,paper)
  p.dot(x,y,size,paper,2.1,size,accent)
  const c=p.c
  c.fillStyle=accent
  c.textAlign='center'
  c.textBaseline='middle'
  c.font='600 '+(size*1.26)+'px "IBM Plex Mono", monospace'
  c.fillText(String(n),x,y+1.4)
}

/**
 * Render aligned to CSS pixel dimensions. Existing transforms, including a
 * device-pixel-ratio scale, are preserved. Returned anchors are normalized.
 */
export function drawCamera(ctx:CanvasRenderingContext2D,width:number,height:number,o:CameraOptions={}){
  const p=new Etching(ctx)
  const {position=.5,magnification=1,edge=false,flip=false,ghost=false,unloaded=false}=o
  const explode=clamp(o.explode??0),lift=clamp(o.lift??0)
  const angle=o.rotation??(edge?Math.PI/2:0)
  const width0=o.width??40,height0=o.height??10
  const co=Math.abs(Math.cos(angle)),si=Math.abs(Math.sin(angle))
  const h=co*height0+si*width0,w=si*height0+co*width0
  const suspended=unloaded||lift>0||explode>0
  const model=beam(w,h,position,suspended?0:100)
  const center=1000*position
  const clearance=lift*105
  const rise=-58*explode
  const slopeA=model.deflection(.0001)/.1
  const slopeB=-model.deflection(.9999)/.1
  const y=(x:number)=>rise+magnification*(x<0?slopeA*x:x>1000?slopeB*(x-1000):model.deflection(x/1000))
  // Split roller contacts are for the elevation. The force model uses their
  // idealized central resultant, including in the leveling-slide position.
  const dropA=y(center-108)-h/2,dropB=y(center+108)-h/2
  const pitch=Math.atan2(dropB-dropA,216)
  const bogieBase=(dropA+dropB)/2-clearance-explode*55
  const trim=Math.max(0,(40-h)/2)+(dropA+dropB)/2-(y(center)-h/2)
  const bodyBase=bogieBase-70-trim-134*explode
  const extra=57*explode
  const frameLeft=Math.min(-134,center-235)
  const frameRight=Math.max(1134,center+318+extra)
  const frameTop=-415-247*explode-clearance
  const frameBottom=189
  const scale=Math.min(width/(frameRight-frameLeft),height/(frameBottom-frameTop))
  const dx=(width-scale*(frameLeft+frameRight))/2
  const dy=(height-scale*(frameTop+frameBottom))/2
  const project=(x:number,y:number):Point=>[(dx+x*scale)/width,(dy+y*scale)/height]
  const camera:Point=[center-140,bodyBase-93]
  const carriage:Point=[center+51,bogieBase-30]
  const wheelXY=(side:number):Point=>[center+side*108*Math.cos(pitch)+24*Math.sin(pitch),bogieBase+side*108*Math.sin(pitch)-24*Math.cos(pitch)]
  const cut=(o.section??position)*1000
  const probe=(o.section??.373)*1000
  const anchor=[center<500?860:140,y(center<500?860:140)] as Point
  const anchors={
    wheel:project(...wheelXY(1)),camera:project(...camera),carriage:project(...carriage),
    rail:project(...anchor),lens:project(center-2+199*1.46+extra,bodyBase-64*1.46),
    cut:project(cut,y(cut)),probe:project(probe,y(probe)-h*clamp(o.probe??0,-1,1)/2),
  }
  ctx.save()
  try {
    ctx.lineJoin='round'
    ctx.lineCap='round'
    if(!o.transparent){
      ctx.fillStyle=paper
      ctx.fillRect(0,0,width,height)
    }
    if(o.dots??!o.transparent){
      const spacing=Math.max(15,scale*33)
      ctx.fillStyle='#191A1860'
      ctx.beginPath()
      for(let i=.5*spacing;i<width;i+=spacing)for(let j=.5*spacing;j<height;j+=spacing)
        ctx.rect(i,j,1.22,1.22)
      ctx.fill()
    }
    ctx.translate(dx,dy)
    ctx.scale(scale,scale)
    if(!o.carriageOnly){
      for(const X of [0,1000]){
        pedestal(p,X,h/2-22*explode,X>0)
        if(explode)p.guide(X,h/2-22*explode,X,rise+h/2)
      }
    }
    const visible=()=>{
      if(!o.carriageOnly)rail(p,y,h,w,flip)
      if(!unloaded){
        if(explode||lift){
          for(const offset of [-108,108])p.guide(center+offset,y(center+offset)-h/2,center+offset,bogieBase)
        }
        bogie(p,center,bogieBase,pitch,bodyBase,trim,explode)
      }
    }
    visible()
    if(ghost){
      const old=beam(40,10,position)
      p.trace(Array.from({length:101},(_,i)=>[i*10,rise+old.deflection(i/100)*magnification]))
      ctx.setLineDash([10,7])
      p.pen(3.5,paper)
      p.pen(1.65,ink)
      ctx.setLineDash([])
    }
    if(!unloaded)body(p,center,bodyBase,extra/1.46)
    if(o.section!==undefined){
      const yc=y(cut)
      p.guide(cut,yc-h/2-23,cut,yc+h/2+23)
      p.dot(cut,yc-h*clamp(o.probe??0,-1,1)/2,5.6,accent,2,5.6,paper)
    }
    if(o.leaders&&!unloaded){
      const side=center>500?-1:1
      const r=clamp(13.8/scale,19,28)
      const leftSpace=center-frameLeft
      if(leftSpace>322)badge(p,1,camera,[center-297,bodyBase-205],r)
      else badge(p,1,[center+19,bodyBase-168],[center+171,bodyBase-265],r)
      badge(p,2,[center+51*side,bogieBase-30],[center+side*253,bogieBase-72],r)
      badge(p,3,anchor,[anchor[0]+side*76,anchor[1]-96],r)
    }
    if((o.loupe??true)&&!suspended&&!o.carriageOnly&&!o.leaders&&o.section===undefined){
      // Relocate the loupe when the carriage approaches it. Its leader always
      // attaches to the wheel being enlarged, on the same side of the frame.
      const side=center<=514?1:-1
      const limit=side===1?frameRight:frameLeft
      const free=Math.abs(limit-center)-(side===1?304:230)
      const R=clamp((free-18)/2,112,192)
      const x=limit-side*(R+9),Y=Math.max(frameTop-100,(-dy+18)/scale)+R
      const [u,v]=wheelXY(side)
      const target:Point=[u+side*20,v+2]
      const route:Point[]=[target]
      const cornerX=side===1?center+308:center-221
      const cornerY=side===1?bodyBase+42:bodyBase+11
      if(Y<cornerY&&target[1]+(Y-target[1])*(cornerX-target[0])/(x-target[0])<cornerY)route.push([cornerX,cornerY])
      route.push([x,Y])
      p.trace(route)
      p.pen(5.9,paper)
      p.pen(2.5,ink)
      p.dot(...target,4,ink,1.7,4,paper)
      ctx.save()
      p.dot(x,Y,R,paper,0)
      ctx.clip()
      ctx.translate(x,Y)
      ctx.scale(R/51,R/51)
      ctx.translate(-u,-v-4)
      visible()
      ctx.restore()
      p.arc(x,Y,R-2,0,tau,4.2,paper)
      p.arc(x,Y,R,0,tau,2.5)
    }
  } finally {ctx.restore()}
  return anchors
}
