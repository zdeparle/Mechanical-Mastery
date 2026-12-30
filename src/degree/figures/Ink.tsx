import {useLayoutEffect,useRef,useState,type ReactNode,type RefObject} from 'react'
import {panAcross} from '../../ui/pan'

/** Dimensioned diagrams have a fixed drawing scale. The caption, annotations
 * and magnifier reflow independently. No fonts or images are fetched here. */
export type Drawing={name:string,description:string,height:number,lines:ReactNode,width?:number}
export type DrawingKey=`problem-${number}`|`example-${number}`|`solution-${number}`|`section-${number}`|'assignment'
export type Figures=Partial<Record<DrawingKey,Drawing>>
/** Independent views. Neither the first question nor its solution may
 * show the change of conditions reserved for the second question. */
export type PairDrawings={a?:Drawing,b?:Drawing}
export function drawing(name:string,description:string,height:number,lines:ReactNode,width=420):Drawing{
  return {name,description,height,lines,width}
}
export const ink='currentColor',paper='var(--paper)',wash='var(--wash)',red='var(--oxide)',gray='var(--gray)',green='var(--teal)'
export const motion='var(--travel)',inside='var(--section)'
export const path=(d:string,width=1.5,color=ink,fill='none',dash?:string)=>
  <path d={d} fill={fill} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}/>
export const rect=(x:number,y:number,w:number,h:number,fill=wash,line=ink,r=0)=>
  <rect x={x} y={y} width={w} height={h} stroke={line} fill={fill} strokeWidth="1.5" rx={r}/>
export const circle=(x:number,y:number,r:number,fill=paper,line=ink,weight=1.5)=>
  <circle cx={x} cy={y} r={r} stroke={line} fill={fill} strokeWidth={weight}/>
export const label=(x:number,y:number,s:string,color=ink,align:'middle'|'start'|'end'='middle',size=16)=>
  <text x={x} y={y} fontSize={size} fill={color} textAnchor={align} stroke={paper} strokeWidth={3} strokeLinejoin="round" paintOrder="stroke">{s}</text>
export const axis=(x:number,y:number,x1:number,y1:number)=>
  path(`M${x} ${y} L${x1} ${y1}`,1,gray,'none','12 4 2 4')
export function arrow(x:number,y:number,a:number,b:number,color=red,open=false,weight=2){
  const angle=Math.atan2(b-y,a-x)*180/Math.PI
  return <g>
    {path(`M${x} ${y} L${a} ${b}`,weight,color,'none',color===motion?'6 4':undefined)}
    <g transform={`translate(${a} ${b}) rotate(${angle})`}>{path('M-10 -4 L0 0 L-10 4'+(open?'':' Z'),1.55,color,open?'none':color)}</g>
  </g>
}
export function span(x:number,b:number,y:number,extension:number,caption:string){
  const ext=y<extension?-1:1
  return <g>
    {path(`M${x} ${extension} V${y+ext*6} M${b} ${extension} V${y+ext*6} M${x} ${y} H${b}`,1,gray)}
    {path(`M${x+8} ${y-2.5} L${x} ${y}l8 2.5Z M${b-8} ${y-2.5} L${b} ${y}l-8 2.5Z`,1,gray,gray)}
    {label((x+b)/2,y-7,caption,ink,'middle',15)}
  </g>
}
/** True 45° hatching bounded by a rectangular face. */
export function hatch(x:number,y:number,w:number,h:number,space=7){
  let d=''
  for(let s=space/2;s<w+h;s+=space){
    d+=`M${x+Math.max(0,s-h)} ${y+Math.min(h,s)}L${x+Math.min(w,s)} ${y+Math.max(0,s-w)}`
  }
  return <g>{rect(x,y,w,h,paper)}{path(d,.75,gray)}</g>
}
export function support(x:number,y:number,roller=false){
  return <g transform={`translate(${x} ${y})`}>
    {path('M-12 19 L0 0 L12 19 Z',1.6,ink,paper)}
    {roller&&<>{circle(-7,22.5,3.2)}{circle(7,22.5,3.2)}</>}
    <g transform={roller?'translate(0 7)':undefined}>
      {path('M-19 20 H19',1.8)}
      {path('M-16 20l-5 6 M-9 20l-5 6 M-2 20l-5 6 M5 20l-5 6 M12 20l-5 6 M19 20l-5 6',1,gray)}
    </g>
    {circle(0,0,4)}
  </g>
}
export const hub=(x:number,y:number,r:number)=> <g>
  {circle(x,y,r,wash)}{circle(x,y,r*.75,paper,gray,1)}{circle(x,y,r*.34,wash)}
  {path(`M${x-5} ${y}h10 M${x} ${y-5}v10`,1)}
</g>
export function coil(x:number,y:number,x1:number,turns=6,amp=11,color=ink){
  const step=(x1-x-20)/(2*turns)
  let d=`M${x} ${y}h10`
  for(let i=0;i<2*turns;i++)d+=`L${x+10+step*(i+.5)} ${y+(i%2?amp:-amp)}`
  return path(d+`L${x1-10} ${y}H${x1}`,1.65,color)
}
/** Reflect the actual visible part of a drawing. Only attach listeners
 * for an open magnifier. Native scrolling and the keyboard work without it. */
function PanControls({view,name}:{view:RefObject<HTMLDivElement|null>,name:string}){
  const [part,setPart]=useState({start:0,size:1})
  useLayoutEffect(()=>{
    const area=view.current
    if(!area)return
    const measure=()=>{
      const width=area.scrollWidth
      if(!width)return
      const size=Math.min(1,area.clientWidth/width)
      setPart({start:Math.max(0,Math.min(1-size,area.scrollLeft/width)),size})
    }
    const observer=new ResizeObserver(measure)
    observer.observe(area)
    const picture=area.querySelector('svg')
    if(picture)observer.observe(picture)
    area.addEventListener('scroll',measure,{passive:true})
    measure()
    return ()=>{
      area.removeEventListener('scroll',measure)
      observer.disconnect()
    }
  },[view])
  if(part.size>=.999)return null
  function move(sign:number){
    const area=view.current
    // Keep a quarter of this view in sight as a reference for the next.
    if(area)area.scrollLeft+=sign*Math.max(1,Math.floor(area.clientWidth*.75))
  }
  return <><div className="plate-pan" role="group" aria-label={'Move across '+name}>
    <button type="button" aria-disabled={part.start<.001} onClick={()=>move(-1)}>
      <span aria-hidden>←</span> Left
    </button>
    <span className="plate-range" aria-hidden><span style={{width:part.size*100+'%',left:part.start*100+'%'}}/></span>
    <button type="button" aria-disabled={part.start+part.size>.999} onClick={()=>move(1)}>
      Right <span aria-hidden>→</span>
    </button>
  </div>
    <small>Scroll across the drawing or use the arrow keys while it has focus. Home and End jump to either edge.</small>
  </>
}

export function Diagram({item,folio,print=false}:{item?:Drawing,folio:string,print?:boolean}){
  const [expanded,show]=useState(false)
  const view=useRef<HTMLDivElement>(null)
  if(!item)return null
  return <figure className="engineering-plate">
    <figcaption><span className="mini">{folio}</span><strong>{item.name}</strong></figcaption>
    <div className="plate-zoom">
      {!print&&<details className="magnify-plate" onToggle={e=>show(e.currentTarget.open)}>
        <summary>{expanded?'Fit full diagram':'Enlarge diagram'}<span className="sr"> · {item.name}</span></summary>
        {expanded&&<PanControls view={view} name={item.name}/>}
      </details>}
      <div ref={view} className="plate-paper" role="group" aria-label={item.name} tabIndex={print?undefined:0} onKeyDown={print?undefined:panAcross}>
        <svg viewBox={`0 0 ${item.width??420} ${item.height}`} role="img" aria-label={item.description} focusable="false">
          <title>{item.name}</title><desc>{item.description}</desc>
          {item.lines}
        </svg>
      </div>
    </div>
  </figure>
}
