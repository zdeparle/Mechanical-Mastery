import {drawing,arrow,hatch,label,path,rect,gray,ink,motion,paper,wash} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Single-line hoist",
  "A horizontal arm is fixed at the left. The motor at its free end lifts the 60 N load on one vertical line. The speed arrow marks upward travel of the load.",241,<>
  {hatch(31,66,29,78)}
  {rect(60,92,208,20)}
  {rect(268,77,80,50,wash,ink,4)}
  {label(308,108,'Motor')}
  {dim(60,308,38,69,'0.30 m')}
  {label(162,140,'EI = 900 N·m²')}
  {path('M308 127V183',2)}
  {rect(265,183,86,42,paper)}
  {label(308,210,'60 N')}
  {arrow(365,217,365,158,motion,true)}
  {label(399,147,'0.20 m/s',motion,'end')}
</>)
