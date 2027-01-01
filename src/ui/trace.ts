import type {Plot,Point,Series} from '../rigs/types'

/** A path in the plane needs a different drawing from a single-valued
 * quantity. These choices concern the experiment, never the grading rule. */
export type TraceKind='line'|'reversal'|'slopes'|'shear'|'seam'|'cycle'|'vector'|'observations'|'intervals'|'return'
export function traceKind({title,xLabel,yLabel}:Plot):TraceKind {
  if(xLabel==='Volume'&&/pressure/i.test(yLabel))return 'cycle'
  switch(title){
    case 'Sign at the reversal':return 'reversal'
    case 'Acceleration between commands':return 'slopes'
    case 'Shear across the load':return 'shear'
    case 'Temperature along the path':return 'seam'
    case 'External forces on this body':return 'vector'
    case 'Simulated fixture at four temperatures':return 'observations'
    case 'Acceptance and evidence':return 'intervals'
    case 'Load and release':return 'return'
    default:return 'line'
  }
}

export const samplingNotes:Partial<Record<TraceKind,string>>={
  reversal:'At reversal the open end gives the incoming velocity. The filled end starts the return.',
  shear:'Samples on either side of the load share a cut position. Read the left and right limits separately.',
  seam:'Stations 0 and 2 mark the source and sink. Both faces of the joint are at station 1.',
  observations:'Each point is a simulated reading. The short bars span its lower and upper bounds.',
}

/** Never reorder samples. A pressure path can run backward, and two
 * observations at the same x need not describe the same physical event. */
export function endMarks(kind:TraceKind,series:Series,trace:number){
  const limits:{row:number,open:boolean}[]=[]
  if(trace!==0||!['shear','reversal','slopes','seam'].includes(kind))return limits
  const pts=series.points
  const threshold=32*Number.EPSILON*Math.max(1,...pts.map(([,y])=>Math.abs(y)))
  for(let i=1;i<pts.length;i++){
    if(pts[i][0]!==pts[i-1][0]||Math.abs(pts[i][1]-pts[i-1][1])<=threshold)continue
    limits.push({row:i-1,open:kind!=='seam'},{row:i,open:kind==='shear'||kind==='slopes'})
  }
  return limits
}

/** Preserve the distinction between an endpoint and a one-sided limit
 * when moving the sampler with the keyboard or reading the table aloud. */
export function stationName(kind:TraceKind,s:Series,trace:number,row:number){
  if(s.sampleLabels?.[row])return s.sampleLabels[row]
  if(trace!==0)return
  if(kind==='seam')return ['Source','Pad face','Sink face','Sink'][row]
  const i=endMarks(kind,s,trace).findIndex(m=>m.row===row)
  if(i<0)return
  if(kind==='slopes')return i%2?'Just after the change':'Just before the change'
  if(kind==='reversal')return i%2?'Start of return':'Just before reversal'
}

type Axis={low:number,high:number,ticks:{value:number,text:string}[]}
function typeset(n:number,step:number) {
  if(Math.abs(n)<step*1e-8)return '0'
  const sign=n<0?'−':'',a=Math.abs(n)
  const places=Math.max(0,Math.ceil(-Math.log10(step))+1)
  if(a>=1e5||a<.001||places>6){
    const digits=Math.min(9,Math.max(0,Math.ceil(Math.log10(a/step))+1))
    const [m,e]=a.toExponential(digits).split('e')
    return sign+Number(m)+'e'+String(Number(e)).replace('-','−')
  }
  return sign+Number(a.toFixed(places))
}

/** At most a handful of ticks, with an explicit scale for flat traces.
 * Extending the scale must never synthesize samples. */
export function axis(a:number,b:number,bins:number):Axis{
  const center=(a+b)/2
  if(a===b||b-a<Math.abs(center)*1e-5){
    const pad=a===b?Math.abs(center)*.1||1:Math.abs(center)*1e-5
    a=center-pad;b=center+pad
  }
  const raw=(b-a)/bins,scale=10**Math.floor(Math.log10(raw))
  const step=([1,2,2.5,5,10].find(n=>n*scale>=raw*(1-1e-12))??10)*scale
  const start=Math.floor(a/step+1e-9),end=Math.ceil(b/step-1e-9)
  const ticks=Array.from({length:end-start+1},(_,i)=>{
    const value=(i+start)*step
    return {value,text:typeset(value,step)}
  })
  return {low:Math.min(a,start*step),high:Math.max(b,end*step),ticks}
}

export function layoutFor(plot:Plot,width:number){
  const kind=traceKind(plot)
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
  for(const s of plot.series)for(const [x,y] of s.points){
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
  }
  // A perfectly cancelling drive can leave a floating-point residue
  // around 10⁻¹⁷ mm. Preserve the samples without magnifying that noise.
  if(plot.yUnit==='mm'&&Math.max(Math.abs(y0),Math.abs(y1))<1e-12){
    y0=-.001;y1=.001
  }
  const size=Math.max(260,Math.min(1000,Math.round(width)||600))
  const font=size<360?13:size<510?14:16
  const textWidth=(s:string)=>Math.ceil(.64*font*s.length)
  const widest=(a:Axis)=>Math.max(...a.ticks.map(t=>textWidth(t.text)))
  let y=axis(y0,y1,kind==='intervals'?2:4)
  let x=axis(x0,x1,size<420?3:5)
  const left=Math.max(widest(y)+15,widest(x)/2+4,kind==='vector'?textWidth('−300')+15:0),top=14
  const bottom=top+Math.round(Math.min(305,Math.max(150,size*.412)))
  const right=size-Math.max(14,Math.ceil(widest(x)/2)+4,kind==='vector'?textWidth('−300')/2+4:0)
  // On a force diagram a newton must occupy the same distance on both
  // axes. Pad the shorter span instead of changing the arrow's slope.
  if(kind==='vector'){
    const unit=Math.max((x1-x0)/(right-left-20),(y1-y0)/(bottom-top-20))||1
    const interval=axis(0,unit*Math.max(45,(right-left)/8),1).high
    const pad=(a:number,b:number,pixels:number)=>{
      const half=unit*pixels/2,middle=(a+b)/2
      const low=middle-half,high=middle+half
      const ticks:Axis['ticks']=[]
      for(let k=Math.ceil(low/interval);k<=Math.floor(high/interval);k++){
        const value=k*interval
        ticks.push({value,text:typeset(value,interval)})
      }
      return {low,high,ticks}
    }
    x=pad(x0,x1,right-left);y=pad(y0,y1,bottom-top)
  }
  const X=(u:number)=>left+(right-left)*(Math.min(x.high,Math.max(x.low,u))-x.low)/(x.high-x.low)
  const Y=(v:number)=>bottom-(bottom-top)*(v-y.low)/(y.high-y.low)
  // Suppress crowded tick labels without narrowing the drawing or
  // changing a sample. Give the two end labels priority.
  const ticks=x.ticks
  const chosen=ticks.length<2?[...ticks]:[ticks[0],ticks.at(-1)!]
  for(const tick of ticks.slice(1,-1)){
    if(chosen.every(other=>Math.abs(X(other.value)-X(tick.value))>=
      .5*(textWidth(other.text)+textWidth(tick.text))+12))chosen.push(tick)
  }
  if(kind==='vector'){
    const sparse:typeof y.ticks=[]
    for(const tick of [...y.ticks].sort((a,b)=>Math.abs(a.value)-Math.abs(b.value))){
      if(sparse.every(g=>Math.abs(Y(g.value)-Y(tick.value))>font+5))sparse.push(tick)
    }
    y={...y,ticks:sparse.sort((a,b)=>a.value-b.value)}
    if(Math.abs(X(ticks.at(-1)!.value)-X(ticks[0].value))<widest(x)+6)chosen.splice(0,chosen.length,ticks.find(t=>t.value===0)??ticks[0])
  }
  x={...x,ticks:chosen.sort((a,b)=>a.value-b.value)}
  return {kind,x,y,X,Y,width:size,height:bottom+font+29,left,top,right,bottom,font}
}
export type Layout=ReturnType<typeof layoutFor>

export function nearestSample(plot:Plot,layout:Layout,point:Point){
  let dist=Infinity,trace=0,row=0
  for(const [i,s] of plot.series.entries())for(const [j,[x,y]] of s.points.entries()){
    const d=(layout.X(x)-point[0])**2+(layout.Y(y)-point[1])**2
    if(d<dist){dist=d;trace=i;row=j}
  }
  return {trace:plot.comparison?.by==='trace'?trace:0,row}
}
/** A table can convey a change in trend, even when no drawing is visible.
 * These are extrema among the returned samples, never continuous optima. */
export function sampleSpan(s:Series){
  let min=0,max=0
  for(let j=1;j<s.points.length;j++){
    if(s.points[j][1]<s.points[min][1])min=j
    if(s.points[j][1]>s.points[max][1])max=j
  }
  return {min,max}
}
