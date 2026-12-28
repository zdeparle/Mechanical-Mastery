export type Ctx = CanvasRenderingContext2D
type Color = string|CanvasGradient
export const pi=Math.PI

export function paint(c:Ctx) {
  function color(g:CanvasGradient,stops:string[]){
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s)); return g
  }
  const vert=(y:number,h:number,...stops:string[])=>color(c.createLinearGradient(0,y,0,y+h),stops)
  const horiz=(x:number,w:number,...stops:string[])=>color(c.createLinearGradient(x,0,x+w,0),stops)
  const glow=(x:number,y:number,r:number,...stops:string[])=>color(c.createRadialGradient(x,y,0,x,y,r),stops)
  function box(x:number,y:number,w:number,h:number,fill:Color,r=0,stroke?:Color,weight=1){
    c.fillStyle=fill
    if(!r && !stroke) {c.fillRect(x,y,w,h);return}
    c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
    if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.stroke()}
  }
  function disc(x:number,y:number,r:number,fill:Color,stroke?:Color,weight=1,aspect=1){
    c.beginPath();c.ellipse(x,y,r*aspect,r,0,0,2*pi)
    c.fillStyle=fill;c.fill()
    if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.stroke()}
  }
  function poly(points:number[],fill:Color,stroke?:Color,weight=1){
    c.beginPath();c.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
    c.closePath();c.fillStyle=fill;c.fill()
    if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.stroke()}
  }
  function line(points:number[],stroke:Color,weight=1,dashes:number[]=[]){
    c.beginPath();c.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
    c.strokeStyle=stroke;c.lineWidth=weight
    if(dashes.length)c.setLineDash(dashes)
    c.stroke()
    if(dashes.length)c.setLineDash([])
  }
  function label(text:string,x:number,y:number,size:number,fill:Color='#eef5f1',align:CanvasTextAlign='center',weight=500){
    c.font=weight+' '+size+'px "IBM Plex Mono",monospace'
    c.fillStyle=fill;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y)
  }
  return {vert,horiz,glow,box,disc,poly,line,label}
}

export function rng(seed=75){
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}
