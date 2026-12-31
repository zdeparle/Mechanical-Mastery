import {drawing,hatch,label,path,rect,gray,ink,inside,paper} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Probe arm before heating",
  "The arm extends from the fixed end at the left toward the part at the right. The clearance is shown schematically. The temperature rise applies along the entire length.",193,<>
  {hatch(37,64,28,73,7)}
  {rect(65,88,236,24)}
  {path('M301 88L325 100L301 112',1.5,ink,paper)}
  {hatch(362,65,30,72,9)}
  {dim(65,325,37,77,'300 mm')}
  {label(184,75,'Rise 10 K',inside)}
  {label(185,137,'23 µm/(m·K)')}
  {label(57,169,'Fixed end')}
  {label(377,169,'Part')}
</>)
