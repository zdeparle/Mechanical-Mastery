import type {ReactNode} from 'react'

export const paper='var(--plate)',spot='var(--spot)',glint='var(--glint)',line='currentColor'
export const PI=Math.PI
export const series=(n:number,fn:(i:number)=>ReactNode)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>)
const round=(x:number)=>Math.round(100*x)/100
export function trace(n:number,fn:(u:number)=>[number,number]){
  return Array.from({length:n+1},(_,i)=>{
    const [x,y]=fn(i/n)
    return (i?'L':'M')+round(x)+' '+round(y)
  }).join('')
}

export function Axis({x=0,y=0,length,angle=0,color=line}:{x?:number,y?:number,length:number,angle?:number,color?:string}){
  return <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={color}>
    <path d={`M0 0H${length-5}`}/>
    <path d="M0 0L-10 -3L-8 0L-10 3Z" transform={'translate('+length+' 0)'} fill={color}/>
  </g>
}
export function Center({x,y,r}:{x:number,y:number,r:number}){
  return <path d={`M${x-r} ${y}h${r*2}M${x} ${y-r}v${r*2}`} strokeWidth=".8" strokeDasharray="16 3 2 3" opacity=".75"/>
}

export function Hatch({x,y,w,n,step=6}:{x:number,y:number,w:number,n:number,step?:number}){
  return <path strokeWidth=".75" d={Array.from({length:n},(_,i)=>`M${x+step*i} ${y}l${-w} ${w}`).join('')}/>
}

export function Cross({x,y,r=4}:{x:number,y:number,r?:number}){
  return <path d={`M${x-r} ${y}h${2*r}M${x} ${y-r}v${r*2}`}/>
}
export function Pin({x,y,r=8}:{x:number,y:number,r?:number}){
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={paper}/>
    <circle r={r-3} strokeWidth=".8"/>
    <circle r="1.6" fill={spot} stroke="none"/>
  </g>
}
