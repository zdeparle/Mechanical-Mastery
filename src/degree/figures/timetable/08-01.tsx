import {drawing,arrow,axis,circle,label,path,gray,ink,paper,red} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Origins for the balance",
  "The original base and the fixed point are 80 mm apart. The new base lies 50 mm to the left of the original. The upward load stays at the fixed point as the base moves.",213,<>
  {label(141,30,'Links 300 mm and 180 mm')}
  {axis(32,104,395,104)}
  {circle(72,104,7,paper,ink,2)}{circle(172,104,7,paper,ink,2)}
  {label(72,82,'New base')}{label(172,82,'Old base')}
  {arrow(332,96,332,26)}
  {circle(332,104,5,ink)}
  {label(355,47,'4 N',red,'start')}
  {label(346,84,'Point',ink,'start')}
  {dim(72,172,172,118,'50 mm')}{dim(172,332,172,118,'80 mm')}
</>)
