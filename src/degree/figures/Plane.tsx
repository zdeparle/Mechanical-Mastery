import {arrow,gray,ink,label,path} from './Ink'

/** Draw a single continuous branch in the page coordinate system.
 * Supply the interval explicitly so real endpoints lie on the curve. */
type Point=readonly [number,number]
export function trace(at:(t:number)=>Point,start:number,end:number,steps=100){
  if(!Number.isInteger(steps)||steps<1)throw Error('Invalid number of plotting intervals')
  let d=''
  for(let i=0;i<=steps;i++){
    const [x,y]=at(i===steps?end:start+(end-start)*i/steps)
    if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Nonfinite point on a diagram')
    d+=(i?' L':'M')+Math.round(100*x)/100+' '+Math.round(100*y)/100
  }
  return d
}
/** A broken line for a projection or construction. */
export const guide=(d:string)=>path(d,1,gray,'none','4 4')
export const tx=(x:number,y:number,caption:string,offset=21)=><g>
  {path('M'+x+' '+(y-4)+'v9',1.3)}{label(x,y+offset,caption,ink,'middle',15)}
</g>
export const ty=(x:number,y:number,caption:string)=><g>
  {path('M'+(x-4)+' '+y+'h8',1.3)}{label(x-10,y+5,caption,ink,'end',15)}
</g>
export function axes(x:number,y:number,top:number,right:number,left=x,bottom=y){
  return <g>{arrow(left,y,right,y,ink,true,1.35)}{arrow(x,bottom,x,top,ink,true,1.35)}</g>
}
/** Vertical linear dimension, with the label kept clear of the object. */
export function rise(x:number,top:number,bottom:number,extension:number,caption:string,offset=10){
  const s=x>extension?1:-1
  return <g>
    {path('M'+extension+' '+top+'H'+(x+s*5)+'M'+extension+' '+bottom+'H'+(x+s*5)+'M'+x+' '+top+'V'+bottom,1,gray)}
    {path('M'+x+' '+top+'l-2.5 8h5Z M'+x+' '+bottom+'l2.5 -8h-5Z',1,gray,gray)}
    {label(x+s*offset,(top+bottom)/2+5,caption,ink,s===1?'start':'end',15)}
  </g>
}
