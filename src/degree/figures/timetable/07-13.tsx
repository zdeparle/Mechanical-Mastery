import {drawing,arrow,hatch,label,path,rect,gray,motion,paper} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Stop before contact",
  "A moving face approaches a stop across an initial gap of 0.12 mm. The arrow marks increasing approach at 5 mm/s. The stiffness label belongs to the stop in contact.",202,<>
  {rect(22,83,132,57)}
  {hatch(366,68,26,87)}
  {rect(255,83,111,57,paper)}
  {path('M154 83V140 M255 83V140',3)}
  {label(310,117,'Stop')}
  {dim(154,255,42,76,'0.12 mm')}
  {arrow(49,53,124,53,motion,true)}
  {label(86,36,'5 mm/s',motion)}
  {label(88,117,'Moving face')}
  {label(302,179,'10 kN/mm')}
</>)
