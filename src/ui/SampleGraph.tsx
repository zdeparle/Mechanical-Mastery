import {memo,useId,useRef} from 'react'
import type {PointerEvent} from 'react'
import type {Plot,Point} from '../rigs/types'
import {readable} from '../rigs/format'
import {useSize} from './base'
import {endMarks,layoutFor,nearestSample,samplingNotes,sampleSpan,stationName,type Layout} from './trace'
import './trace.css'

const tones=['var(--oxide)','var(--teal)','var(--trace-third)','var(--trace-fourth)']
const dash=[undefined,'9 5','2 5','12 4 2 4']
const unit=(name:string,dimension:string)=>dimension?name+' / '+dimension:name
const label=(value:number)=>Math.abs(value)>1e6||value!==0&&Math.abs(value)<.00001?
  value.toExponential(3).replace(/^-/,'−'):readable(value,6)

function Glyph({n,x,y,r=5}:{n:number,x:number,y:number,r?:number}){
  switch(n){
    case 1:return <rect x={x-r} y={y-r} width={r*2} height={r*2}/>
    case 2:return <path d={'M'+x+' '+(y-r-1)+' l'+(r+1)+' '+(r+1)+' l'+(-r-1)+' '+(r+1)+' l'+(-r-1)+' '+(-r-1)+'Z'}/>
    case 3:return <path d={'M'+x+' '+(y-r-2)+' l'+(r+1)+' '+(2*r+2)+' h'+(-2*r-2)+'Z'}/>
    default:return <circle cx={x} cy={y} r={r}/>
  }
}

function Key({name,i,isolated}:{name:string,i:number,isolated:boolean}){
  return <span className="trace-key">
    <svg aria-hidden="true" width={40} height={20} viewBox="0 0 40 20" fill="var(--paper)" stroke={tones[i]} strokeWidth={2.1}>
      {!isolated&&<path d="M0 10 H40" strokeDasharray={dash[i]}/>}
      {isolated&&i>1&&<path d="M9 10 H31"/>}
      <g fill={tones[i]} stroke="var(--paper)" strokeWidth={1}><Glyph n={i} x={20} y={10} r={4.8}/></g>
    </svg>
    {name}
  </span>
}

function GraphLines({plot,layout:g}:{plot:Plot,layout:Layout}){
  const {X,Y,left,right,top,bottom,font,kind}=g
  const xTicks=(kind==='seam'?['Source','Seam','Sink'].map((text,value)=>({value,text})):g.x.ticks)
  return <>
    <g className="trace-grid" fontSize={font}>
      {g.y.ticks.map(t=><g key={t.value}>
        <path d={'M'+(left-4)+' '+Y(t.value)+'H'+right} className={t.value===0?'trace-zero':undefined}/>
        <text x={left-10} y={Y(t.value)+.33*font} textAnchor="end">{t.text}</text>
      </g>)}
      {xTicks.map(t=><g key={t.value}>
        <path d={'M'+X(t.value)+' '+top+'V'+(bottom+5)} className={t.value===0?'trace-zero':undefined}/>
        <text x={X(t.value)} y={bottom+font+17}
          textAnchor={kind==='seam'&&t.value!==1?(t.value===0?'start':'end'):'middle'}>{t.text}</text>
      </g>)}
      <path d={'M'+left+' '+top+'V'+bottom+'H'+right} className="trace-zero"/>
    </g>
    {plot.series.map((s,i)=>{
      const points=s.points,marks=endMarks(kind,s,i)
      const split=new Set(marks.filter((_,j)=>j%2).map(m=>m.row))
      const d=points.map(([x,y],j)=>(j&&!split.has(j)?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2)).join('')
      const start=points[0],last=points.at(-1)!
      const dx=X(last[0])-X(start[0]),dy=Y(last[1])-Y(start[1])
      const angle=Math.atan2(dy,dx)*180/Math.PI
      const length=Math.min(13,Math.hypot(dx,dy)*.6)
      const seriesLine=kind!=='observations'||i===0
      return <g key={i} stroke={tones[i]} fill="none" strokeWidth={2.3} strokeLinejoin="round"
        strokeLinecap="round" data-series={i}>
        {seriesLine&&<path d={d} strokeDasharray={dash[i]}/>}
        {kind==='vector'&&length===0&&<circle cx={X(last[0])} cy={Y(last[1])} r={2.3+i} fill={tones[i]}/>}
        {kind==='vector'&&length>0&&<path
          transform={'translate('+X(last[0])+' '+Y(last[1])+') rotate('+angle+')'}
          fill={tones[i]} stroke="none" d={'M0 0L-'+length+' '+length/2+'V-'+length/2+'Z'}/>}
        {kind==='intervals'&&points.map(([x,y],j)=><path key={j} d={'M'+X(x)+' '+(Y(y)-7)+'v14'}/>)}
        {kind==='cycle'&&points.length>4&&[.16,.61].map(f=>{
          const j=Math.max(1,Math.floor(f*(points.length-1)))
          const [x,y]=points[j],a=X(x)-X(points[j-1][0]),b=Y(y)-Y(points[j-1][1])
          return Math.hypot(a,b)>.06?<path key={j} d="M-5 -4 L1 0 L-5 4"
            transform={'translate('+X(x)+' '+Y(y)+') rotate('+Math.atan2(b,a)*180/Math.PI+')'}/>:null
        })}
        {marks.map(({row:j,open})=><circle key={j} cx={X(points[j][0])} cy={Y(points[j][1])} r={4.6}
          fill={open?'var(--paper)':tones[i]} data-end={open?'open':'closed'}/>)}
        {kind==='observations'&&i===1&&points.map(([x,y],j)=>{
          const pos=X(x),a=Y(plot.series[2].points[j][1]),b=Y(plot.series[3].points[j][1])
          return <g key={j}>
            <path d={'M'+pos+' '+a+'V'+b} strokeWidth={1.75}/>
            <path d={'M'+(pos-6)+' '+a+'h12'} stroke={tones[2]}/>
            <path d={'M'+(pos-6)+' '+b+'h12'} stroke={tones[3]}/>
            <rect x={pos-3} y={Y(y)-3} width={6} height={6} fill="var(--paper)"/>
          </g>
        })}
      </g>
    })}
  </>
}

// Graphs often share the same sampled curve through every frame of a run.
// Only the live abscissa and the selected observations move in that case.
const Curves=memo(GraphLines,(a,b)=>{
  if(a.plot.yUnit!==b.plot.yUnit||a.layout.width!==b.layout.width||a.layout.kind!==b.layout.kind||a.plot.series.length!==b.plot.series.length)return false
  return a.plot.series.every((s,i)=>{
    const other=b.plot.series[i].points
    return other===s.points||other.length===s.points.length&&s.points.every(([x,y],j)=>x===other[j][0]&&y===other[j][1])
  })
})

export function SampleGraph({plot,index,select}:{plot:Plot,index:(i:number)=>number,select:(i:number,j:number)=>void}){
  const [ref,size]=useSize<HTMLElement>()
  const g=layoutFor(plot,size.width)
  const summaryId=useId()
  const pointer=useRef<number|null>(null)
  const {series,xLabel,yLabel,xUnit,yUnit,cursor}=plot
  const here=series.map((s,i)=>s.points[index(i)]).map(([x,y])=>[g.X(x),g.Y(y)] as Point)
  const note=g.kind==='slopes'&&endMarks(g.kind,series[0],0).length?
    'Open ends give the accelerations just before and after a change of slope.':samplingNotes[g.kind]
  function sample(e:PointerEvent<SVGSVGElement>){
    const box=e.currentTarget.getBoundingClientRect()
    if(!box.width||!box.height)return
    const {trace,row}=nearestSample(plot,g,[(e.clientX-box.left)*g.width/box.width,(e.clientY-box.top)*g.height/box.height])
    select(trace,row)
  }
  const axisX=unit(xLabel,xUnit),axisY=unit(yLabel,yUnit)
  const current=cursor!==undefined?label(cursor)+(xUnit?' '+xUnit:''):''
  const title=plot.title+' graph'
  const description=series.map((s,i)=>{
    const j=index(i),pos=stationName(g.kind,s,i,j)
    const [x,y]=s.points[j]
    const {min,max}=sampleSpan(s)
    const lo=label(s.points[min][1]),hi=label(s.points[max][1])
    const span=s.points.length>2?lo===hi?' All readings near '+lo+' '+yUnit+'.':
      ' Sampled range '+lo+' to '+hi+' '+yUnit+'.':''
    return s.label+(pos?', '+pos:'')+', sample '+(j+1)+' of '+s.points.length+', '+label(x)+' '+xUnit+', '+label(y)+' '+yUnit+'.'+span
  }).join(' ')
  return <figure ref={ref} className="trace-sheet">
    <div className="trace-head">
      <span>{axisY}</span>
      {cursor!==undefined&&<span className="trace-live"><span aria-hidden="true">▾</span> {xLabel} {current}</span>}
    </div>
    <svg role="img" aria-label={title} aria-describedby={summaryId} viewBox={'0 0 '+g.width+' '+g.height} width="100%" className="trace-graph"
      onPointerDown={e=>{
        if(!e.isPrimary||e.button!==0)return
        pointer.current=e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        if(e.pointerType==='mouse')sample(e)
      }}
      onPointerMove={e=>{if(pointer.current===e.pointerId&&e.buttons===1&&e.pointerType==='mouse')sample(e)}}
      onPointerUp={e=>{if(pointer.current===e.pointerId){sample(e);pointer.current=null}}}
      onLostPointerCapture={()=>{pointer.current=null}} onPointerCancel={()=>{pointer.current=null}}>
      <desc id={summaryId}>{axisY+' against '+axisX+'. '+(note?note+' ':'')+description}</desc>
      <Curves plot={plot} layout={g}/>
      {cursor!==undefined&&<g aria-hidden="true" data-now={cursor}>
        <path d={'M'+g.X(cursor)+' '+(g.top-4)+'V'+g.bottom} stroke="currentColor" strokeWidth={1.35} strokeDasharray="4 4"/>
        <path fill="currentColor" d={'M'+g.X(cursor)+' '+(g.top+1)+'l-5 -10h10Z'}/>
      </g>}
      {here.map(([x,y],i)=>{
        const s=series[i],j=index(i)
        const limit=endMarks(g.kind,s,i).find(m=>m.row===j)
        const overlaps=here.slice(i+1).filter(([u,v])=>Math.hypot(x-u,y-v)<7).length
        // On the vector diagram the common origin must not cover a
        // short arrow. At a jump keep the inner open or closed mark.
        if(g.kind==='vector')return <g key={i} data-sample={j+1} fill="none" stroke={tones[i]} strokeWidth={1.7}>
          {j===0?(i===0&&<circle cx={x} cy={y} r={2} fill="currentColor" stroke="none"/>):
            <Glyph n={i} x={x} y={y} r={6+overlaps*1.7}/>}
        </g>
        return <g key={i} data-sample={j+1} fill={limit?'none':tones[i]} stroke={limit?tones[i]:'var(--paper)'} strokeWidth={limit?1.65:1.05}>
          <Glyph n={i} x={x} y={y} r={limit?8.5:4.8+overlaps*2.25}/>
        </g>
      })}
    </svg>
    <div className="trace-x">{axisX}</div>
    <div className="trace-legend">{series.map((s,i)=><Key key={i} name={s.label} i={i} isolated={g.kind==='observations'&&i>0}/>)}</div>
    <figcaption>{note&&<span>{note} </span>}{cursor!==undefined&&<span>The dashed guide follows the run. </span>}Tap a reading or use {plot.comparison?.by==='trace'?'the sliders':'the slider'} to select a sample.</figcaption>
  </figure>
}
