import type {Figure} from '../bank/types'

type Trace=Extract<Figure,{kind:'plot'}>
const ink='currentColor',rule='var(--rule)',signal='var(--oxide)'
const label=(n:number)=>String(n).replace('-','−')

/** Draw only the given observations. A table carries the same readings
 * for keyboard users, screen readers and precise numerical work. */
export function ObservationPlot({figure}:{figure:Trace}){
  const {points}=figure
  if(points.length<2||points.length>25)return null
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const first=xs[0],last=xs[xs.length-1],range=last-first
  if(!Number.isFinite(range)||xs.some((x,i)=>i>0&&x<=xs[i-1]))return null
  const lo=Math.min(...ys),hi=Math.max(...ys)
  // Keep zero visible when areas or sign changes matter. The fixed-volume
  // gas readings occupy a narrow pressure range, so use their marked limits.
  const tight=figure.x==='Temperature (K)'&&figure.y==='Absolute pressure (kPa)'&&lo>0&&lo<hi
  const bottom=tight?lo:Math.min(0,lo),top=Math.max(0,hi)
  const flatZero=bottom===top
  const lower=flatZero?-range:bottom,upper=flatZero?range:top
  const span=upper-lower
  if(!Number.isFinite(span)||!span)return null
  const ticks=[...new Set([lower,upper,...ys,...(lower<=0&&upper>=0?[0]:[])])].sort((a,b)=>a-b)
  // Leave one line of type between the closest levels. The yield plateau
  // and the last stress reading need a taller chart than a two-point trace.
  const interval=Math.min(...ticks.slice(1).map((v,i)=>(v-ticks[i])/span))
  const height=Math.max(178,Math.ceil(25/interval)),base=14+height
  if(height>300)return null
  const y=(v:number)=>14+height*((upper-v)/span)
  const left=Math.max(32,...ticks.map(t=>label(t).length*9.4+16))
  const right=336-Math.max(12,label(last).length*4.7+7)
  const x=(v:number)=>left+(right-left)*((v-first)/range)
  // For an unfamiliar archived scale, keep the exact table instead of
  // inventing rounded values or allowing type to run into adjacent ticks.
  const stations=xs.map(x),half=xs.map(v=>label(v).length*4.7)
  for(let i=1;i<stations.length;i++){
    const room=stations[i]-stations[i-1]-half[i]-half[i-1]
    if(room<7){
      stations[i-1]-=(7-room)/2
      stations[i]+=(7-room)/2
    }
  }
  if(left>=right||stations.some((c,i)=>Math.abs(c-x(xs[i]))>4||c+half[i]>336||c-half[i]<0||
    i>0&&c-stations[i-1]<half[i]+half[i-1]+3))return null
  // Calibration stops and transducer samples give discrete observations.
  // The other authored plots specify straight traces or linear segments.
  const connected=figure.x!=='Reference (mm)'&&figure.x!=='Load x from left (m)'
  return <div aria-hidden="true" className="observation-plot">
    <span>{figure.y}</span>
    <svg viewBox={'0 0 336 '+(base+39)} focusable="false" fill="none">
      {xs.map((v,i)=><g key={i}>
        {i>0&&<path d={'M'+x(v)+' 14V'+base} stroke={rule} strokeDasharray="3 4"/>}
        <path d={'M'+x(v)+' '+base+'v5'} stroke={ink}/>
        <text x={stations[i]} y={base+30} fill={ink} textAnchor="middle">{label(v)}</text>
      </g>)}
      {ticks.map(v=><g key={v}>
        <path d={'M'+left+' '+y(v)+'H'+right} stroke={v===0?ink:rule} strokeWidth={v===0?1.3:1}/>
        <path d={'M'+left+' '+y(v)+'h-5'} stroke={ink}/>
        <text x={left-10} y={y(v)+5} fill={ink} textAnchor="end">{label(v)}</text>
      </g>)}
      <path d={'M'+left+' 14V'+base+'H'+right} stroke={ink} strokeWidth={1.3}/>
      {connected&&<polyline points={points.map(([a,b])=>x(a)+','+y(b)).join(' ')}
        stroke={signal} strokeWidth={2.7} strokeLinejoin="round"/>}
      {points.map(([a,b],i)=><circle key={i} cx={x(a)} cy={y(b)} r={4.1}
        stroke={signal} fill="var(--paper)" strokeWidth={2.5}/>)}
    </svg>
    <span>{figure.x}</span>
  </div>
}
