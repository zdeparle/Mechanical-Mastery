import {drawing,arrow,axis,label,path,rect,gray,ink,inside,paper,red,wash} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Panel loading and root section",
  "Uniform pressure acts normal to the panel. The dashed line passes through the center of the loaded area. The given distance runs from the notched root section to this line.",237,<>
  {path('M30 100H66Q80 126 94 100H195V139H30',1.7,ink,wash)}
  {rect(195,92,191,55,paper)}
  {label(243,124,'0.12 m²',inside)}
  {axis(80,75,80,163)}{axis(290.5,40,290.5,163)}
  {arrow(208,42,208,90)}{arrow(263,42,263,90)}{arrow(318,42,318,90)}{arrow(373,42,373,90)}
  {label(291,26,'180 Pa',red)}
  {label(80,62,'Root')}
  {dim(80,290.5,186,158,'0.18 m')}
  {label(130,220,'Section modulus')}{label(262,220,'240 mm³')}
</>)
