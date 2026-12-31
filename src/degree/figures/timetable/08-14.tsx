import {drawing,arrow,axis,hub,label,path,rect,gray,ink,inside,paper,red} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Vane in the reference flow",
  "At the reference speed the vane experiences a transverse drag force of 2.4 N. The indicated radius extends from the joint center to the force line. The second loading condition is not pictured.",232,<>
  {rect(75,99,236,21)}
  {rect(287,90,48,39,paper)}
  {hub(75,109.5,22)}
  {axis(311,25,311,159)}
  {arrow(311,87,311,18)}
  {label(324,42,'2.4 N',red,'start')}
  {label(75,68,'Joint')}
  {label(347,115,'Vane',ink,'start')}
  {dim(75,311,203,143,'0.18 m')}
  {arrow(291,177,291,135,inside,true)}
  {arrow(331,177,331,135,inside,true)}
  {label(277,162,'6 m/s',inside,'end')}
</>)
