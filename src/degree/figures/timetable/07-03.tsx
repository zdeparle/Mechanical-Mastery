import {drawing,arrow,label,path,rect,gray,inside,paper,red} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Tie in axial tension",
  "Opposed axial pulls load the 400 mm tie between the ends of a test fixture. The encoder resolution is given as a cycle count per travel length.",203,<>
  {dim(107,313,39,73,'400 mm')}
  {rect(70,77,37,42)}{rect(313,77,37,42)}
  {rect(107,89,206,18,paper)}
  {path('M77 86L99 110 M77 97L88 110 M88 86L99 99 M321 86L343 110 M321 97L332 110 M332 86L343 99',1.1,gray)}
  {arrow(68,98,16,98)}{arrow(352,98,404,98)}
  {label(40,84,'1 kN',red)}{label(379,84,'1 kN',red)}
  {label(210,77,'25 mm²')}
  {label(210,133,'200 GPa')}
  {label(94,178,'Encoder',inside)}{label(265,178,'100 cycles per 8 mm',inside)}
</>)
