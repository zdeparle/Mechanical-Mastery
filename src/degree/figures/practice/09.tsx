import {drawing,arrow,hatch,label,path,rect,gray,ink,inside,paper,wash,type Figures} from '../Ink'
function signal(prior:string,high:string,low:string,report:string){
 return <>
   {label(82,24,'Prior',gray)}
   {label(292,24,'Given demand',inside)}
   {[65,152].map((y,i)=><g key={i}>
     {rect(20,y-19,126,38)}
     {label(83,y+6,i?'Low':'High '+prior,ink,'middle',15)}
     {arrow(146,y,268,y,inside,true,1.65)}
     {label(207,y-10,i?low:high,inside)}
     {rect(268,y-19,128,38,paper,inside)}
     {label(332,y+5,report,inside,'middle',15)}
   </g>)}
   {label(206,203,'Only the indicated reports are shown',gray,'middle',14)}
 </>
}

export default {
  'example-2':drawing("Demand costs under two line choices",
    "At low demand the small and flexible lines cost 12 and 20 thousand USD respectively. At high demand the costs are 38 and 25 thousand USD. Both choices face the same state of demand. The indicated high-demand probability is 0.4.",244,<>
    {label(203,23,'Cost in thousands of USD',gray)}
    {path('M26 176H397',1.5,gray)}
    {[12,38].map((cost,i)=>{
     const x=115+i*186,other=[20,25][i]
     return <g key={i}>
      {rect(x-56,176-3*cost,51,3*cost,wash)}
      {hatch(x+4,176-3*other,51,3*other)}
      {label(x-31,167-3*cost,String(cost))}
      {label(x+29,167-3*other,String(other))}
      {label(x,199,i?'High · p = 0.4':'Low')}
     </g>
    })}
    {rect(55,216,26,15,wash)}
    {label(92,229,'Small',ink,'start',15)}
    {hatch(230,216,26,15)}
    {label(265,229,'Flexible',ink,'start',15)}
  </>),
  'example-3':drawing("A rush prediction under either demand state",
    "High demand has prior probability 0.25. Conditional on high demand, the chance of a rush prediction is 0.9. Under low demand it is 0.2. Both branches end in the same observed signal. Other reports are omitted.",220,<>
    {signal('0.25','0.9','0.2','Rush')}
  </>),
} satisfies Figures
