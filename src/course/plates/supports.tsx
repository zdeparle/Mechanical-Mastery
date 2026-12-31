import {ink,paper,wash} from './pen'

/** x, y is the pin center on the member centerline. */
export function Joint({x,y}:{x:number,y:number}){
  return <g transform={`translate(${x} ${y})`}>
    <circle r={5.8} fill={paper}/><circle r={2} fill={ink} stroke="none"/>
  </g>
}
export function Foot({x,y,roller=false}:{x:number,y:number,roller?:boolean}){
  const floor=roller?26:18
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0L-13 18H13Z" fill={wash}/>
    {roller&&[-8,0,8].map(w=><circle key={w} cx={w} cy="22" r="3.7" fill={paper} strokeWidth="1.2"/>)}
    <g transform={`translate(0 ${floor})`}>
      <path d="M-17 0H17"/>
      <path d="M-12 0l-5 5M-6 0l-5 5M0 0l-5 5M6 0l-5 5M12 0l-5 5M18 0l-5 5" strokeWidth=".95"/>
    </g>
    <Joint x={0} y={0}/>
  </g>
}
export function Bar({d}:{d:string}){
  return <>
    <path d={d} strokeWidth="7"/>
    <path d={d} strokeWidth="4" stroke={wash}/>
  </>
}
export function Floor({x,y,width}:{x:number,y:number,width:number}){
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0H${width}`} strokeWidth="2"/>
    {Array.from({length:Math.floor(width/10)},(_,i)=><path key={i} d={`M${i*10+8} 0l-7 7`} strokeWidth=".85"/>)}
  </g>
}
