import {drawing,arrow,label,path,rect,gray,green,ink,inside,motion,wash,type Drawing} from '../../Ink'
function bath(x:number,w:number,caption:string){
 return <g transform={`translate(${x} 0)`}>
   {path(`M0 88 H${w} V164 H0 Z`,1.25,green,wash)}
   {path(`M0 67 V164 H${w} V67`,1.9)}
   {rect(w/2-20,100,40,10,inside,inside)}
   {label(w/2,143,caption)}
 </g>
}
export default {
  transfer:drawing("Fresh liquid for each contact",
    "Each schedule starts with the same equilibrated film, after removal of the original solution. One uses a single 2.00 L bath. The other uses two successive fresh 1.00 L baths. The film is removed after each contact.",212,<>
    {label(19,27,'Single contact',ink,'start')}
    {label(19,58,'Film',inside,'start')}
    {bath(15,148,'2.00 L')}
    {path('M42 68 V78 L79 101',1.2,inside)}
    {path('M175 13 V194',1,gray,'none','4 4')}
    {label(294,27,'Successive contacts')}
    {bath(196,74,'1.00 L')}
    {bath(328,74,'1.00 L')}
    {path('M233 79 V53 H365',1.6,motion,'none','5 4')}
    {arrow(365,53,365,79,motion,true,1.6)}
    {label(233,191,'Fresh',green)}
    {label(365,191,'Fresh',green)}
    {label(89,191,'Fresh',green)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
