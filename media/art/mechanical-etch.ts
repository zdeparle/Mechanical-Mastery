import { arrow, colors as C, dot, label, path, shape, withState, type Pen, type Point } from './pen'

export const circle=2*Math.PI

export function at(c:Pen,x:number,y:number,theta:number,fn:()=>void){
  withState(c,()=>{
    c.translate(x,y)
    c.rotate(theta)
    fn()
  })
}

export function rule(c:Pen,a:number,b:number,y:number,color=C.ink,width=2){
  path(c,[[a,y],[b,y]],color,width)
}

export function upright(c:Pen,x:number,a:number,b:number,color=C.ink,width=2){
  path(c,[[x,a],[x,b]],color,width)
}

export function span(c:Pen,x:number,X:number,y:number,color=C.ink){
  upright(c,x,y-12,y+12,color)
  upright(c,X,y-12,y+12,color)
  arrow(c,[x,y],[X,y],color,'dimension',2.7,16)
}

// Engraving follows the face. Outlines go on last to close the cut.
export function hatch(c:Pen,profile:Point[],tone=C.ink,pitch=10,slope=-1.06,fill=C.paper,width=2.6){
  const U=profile.map(([x])=>x),V=profile.map(([,y])=>y)
  const x=(Math.min(...U)+Math.max(...U))/2,y=(Math.min(...V)+Math.max(...V))/2
  const r=.5*Math.hypot(Math.max(...U)-Math.min(...U),Math.max(...V)-Math.min(...V))+2
  withState(c,()=>{
    shape(c,profile,fill)
    c.clip()
    c.translate(x,y)
    c.rotate(slope)
    c.beginPath()
    for(let i=-Math.floor(r/pitch)*pitch;i<=r;i+=pitch){
      c.moveTo(-r,i)
      c.lineTo(r,i)
    }
    c.strokeStyle=tone
    c.lineWidth=1.4
    c.stroke()
  })
  path(c,[...profile,profile[0]],tone,width)
}

export function screw(c:Pen,x:number,y:number,r=10){
  dot(c,x,y,r+1.7)
  dot(c,x,y-1,r-1,C.paper)
  shape(c,Array.from({length:6},(_,i):Point=>[x+.5*r*Math.cos(i*circle/6),y-1+.5*r*Math.sin(i*circle/6)]),C.ink)
}

export function stud(c:Pen,x:number,y:number,color=C.warm,r=8){
  dot(c,x,y,r+3,C.paper)
  dot(c,x,y,r,color)
}

/** Graduated strip. Both labels and ticks derive from the same scale. */
export function tape(c:Pen,left:number,right:number,top:number,parts:number,number:(i:number)=>string){
  const L=left-41,R=right+41,H=top+94
  const shade='#E6E3DA'
  hatch(c,[[L,top+9],[R,top+9],[R,H+9],[L,H+9]],C.ink,6,1.14,shade,2)
  shape(c,[[L,top],[R,top],[R,H],[L,H]],C.paper,C.ink,2.5)
  rule(c,L+1,R-1,H-5,C.grey,1.2)
  for(let k=0;k<=parts*10;k++){
    const u=left+(right-left)*k/(parts*10)
    const major=k%10===0
    upright(c,u,top,top+(major?38:k%5===0?27:16),C.ink,major?2.8:1.45)
    if(major)label(c,number(k/10),u,top+61,29,C.ink,'center','mono')
  }
}

export function indexTab(c:Pen,x:number,tip:number,color=C.warm){
  shape(c,[[x-21,tip-34],[x+21,tip-34],[x,tip]],color,C.ink,1.7)
  upright(c,x,tip-30,tip-7,C.paper,2.5)
}

