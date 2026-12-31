/** All shots are laid out in a 1280 × 720 design frame. Rasterization happens at source resolution. */
export type Pen = CanvasRenderingContext2D
export const W = 1280, H = 720
export const colors = {
  paper: '#faf7ef', ink: '#191a18',
  grey: '#595b57', rule: '#c9c4bb', fog: '#d5e6ef', steel: '#a6a69f',
  warning: '#ffbf77', action: '#eb4824',
  warm: '#ac3019',
  teal: '#00655c', violet: '#4b5185', gold: '#815218', white: '#ffffff',
}
export const sat = (v: number) => Math.max(0, Math.min(1,v))
export const phase = (v: number, a=0,b=1) => sat((v-a)/(b-a))
export const smooth = (v: number, a=0,b=1) => {
  const x=phase(v,a,b)
  return x*x*(3-2*x)
}
export const mix = (a:number,b:number,t:number)=>a+(b-a)*t
export type Point = [number,number]
export function withState(c:Pen, fn:()=>void) {
  c.save()
  try { fn() } finally { c.restore() }
}
export function opacity(c:Pen, t:number, fn:()=>void) {
  if (t>0) withState(c,()=>{ c.globalAlpha*=sat(t); fn() })
}
export function viewport(c:Pen,x:number,y:number,w:number,h:number,fn:()=>void,radius=0) {
  withState(c,()=>{
    c.beginPath()
    c.roundRect(x,y,w,h,radius)
    c.clip()
    c.translate(x,y)
    fn()
  })
}
export function box(c:Pen,x:number,y:number,w:number,h:number,fill:string|CanvasGradient,radius=0) {
  c.fillStyle=fill
  if(radius){
    c.beginPath()
    c.roundRect(x,y,w,h,radius)
    c.fill()
  } else c.fillRect(x,y,w,h)
}
export function dot(c:Pen,x:number,y:number,r:number,fill=colors.ink) {
  c.beginPath()
  c.arc(x,y,r,0,Math.PI*2)
  c.fillStyle=fill
  c.fill()
}
export function path(c:Pen,points:Point[],stroke:string,width=2,dashes:number[]=[]) {
  c.beginPath()
  for (let i=0; i<points.length; i++){
    const [x,y]=points[i]
    if(i===0)c.moveTo(x,y)
    else c.lineTo(x,y)
  }
  c.strokeStyle=stroke
  c.lineWidth=width
  c.setLineDash(dashes)
  c.stroke()
  if(dashes.length)c.setLineDash([])
}
export function shape(c:Pen,p:Point[],fill:string|CanvasGradient,stroke?:string,w=2) {
  c.beginPath()
  for(let i=0;i<p.length;i++){
    if(i===0)c.moveTo(...p[i])
    else c.lineTo(...p[i])
  }
  c.closePath()
  c.fillStyle=fill
  c.fill()
  if(stroke){ c.strokeStyle=stroke; c.lineWidth=w; c.stroke() }
}
export function arrow(c:Pen,a:Point,b:Point,color:string,kind:'load'|'reaction'|'motion'|'internal'|'dimension'='load',width=4,size=15) {
  const [x,y]=a
  const dx=b[0]-x,dy=b[1]-y
  const L=Math.hypot(dx,dy)
  if(L<.01)return
  withState(c,()=>{
    c.translate(x,y); c.rotate(Math.atan2(dy,dx))
    const head=Math.min(size,kind==='dimension'?L*.3:L*.55)
    path(c,[[0,0],[L-1,0]],color,width,kind==='motion'?[12,9]:[])
    const arrowhead=(tip:number,direction:number)=>{
      const points:Point[]=[[tip-head*direction,-head*.48],[tip,0],[tip-head*direction,head*.48]]
      if(kind==='load'||kind==='dimension')shape(c,points,color)
      else path(c,points,color,width)
    }
    arrowhead(L,1)
    if(kind==='dimension') arrowhead(0,-1)
    if(kind==='internal') arrowhead(L-head*.72,1)
  })
}
export function label(c:Pen,s:string,x:number,y:number,size:number,color=colors.ink,alignment:CanvasTextAlign='left',font:'display'|'text'|'mono'|'italic'='text',maxWidth=W-60) {
  const family = font==='mono'?'IBM Plex Mono':font==='display'?'Source Serif 4':font==='italic'?'Source Serif 4 Italic':'Inter'
  const weight=font==='display'?650:font==='mono'?500:450
  c.textAlign=alignment; c.textBaseline='middle'; c.fillStyle=color
  c.font=weight+' '+size+'px "'+family+'", sans-serif'
  const width = c.measureText(s).width
  if(width>maxWidth){
    size = Math.floor(size*maxWidth/width)
    if(size<17)throw Error('Too small to read: '+s)
    c.font=weight+' '+size+'px "'+family+'", sans-serif'
  }
  c.fillText(s,x,y)
  return c.measureText(s).width
}
export function header(c:Pen,category:string,title:string){
  const text=colors.ink
  path(c,[[54,57],[100,57]],colors.action,4)
  // Keep case-sensitive unit symbols intact in captions such as 25 N·m.
  label(c,/\d/.test(category)?category:category.toUpperCase(),117,57,23,colors.grey,'left','mono',1107)
  label(c,title,50,119,54,text,'left','display',1176)
}
export function field(c:Pen) {
  box(c,0,0,W,H,colors.paper)
  c.lineCap='round'; c.lineJoin='round'
}
export function ticks(c:Pen,x:number,y:number,w:number,steps:number,color:string){
  for(let i=0;i<=steps;i++){
    const x0=x+w*i/steps
    path(c,[[x0,y],[x0,y+(i%5===0?18:8)]],color,i%5===0?3:1.5)
  }
}
export function gradient(c:Pen,x:number,y:number,dx:number,dy:number,...stops:string[]) {
  const g=c.createLinearGradient(x,y,x+dx,y+dy)
  for (let i=0;i<stops.length;i++)g.addColorStop(i/(stops.length-1),stops[i])
  return g
}
export function value(v:number,digits=2) {
  if(!Number.isFinite(v))throw Error('Non-finite display value')
  if(Math.abs(v)>=1e6||Math.abs(v)>0&&Math.abs(v)<0.0001)return v.toExponential(2)
  return v.toFixed(digits).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/,'').replace(/^-/,'−')
}
