import {drawing,arrow,label,path,rect,gray,inside,paper,red} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Bar during the dwell",
  "The downward load sits 0.95 m to the right of the left pad. The right pad is 1 m from the left. The logger observes the left pad during the brief dwell.",222,<>
  {rect(26,103,368,16)}
  {dim(50,354,68,98,'0.95 m')}
  {arrow(354,17,354,101)}
  {label(336,27,'400 N',red,'end')}
  {rect(37,119,26,17,paper)}{rect(357,119,26,17,paper)}
  {path('M32 136H68 M352 136H388',2)}
  {label(50,163,'Left pad')}{label(370,163,'Right pad')}
  {label(210,135,'Dwell 3.1 ms',inside)}
  {dim(50,370,204,171,'1 m')}
</>)
