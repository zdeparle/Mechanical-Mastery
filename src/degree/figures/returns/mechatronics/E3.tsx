import {drawing,arrow,circle,label,path,gray,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Velocity commands at the three updates",
    "The held command begins at +50 mm/s at 0 ms, switches to −20 mm/s at 40 ms and goes to zero at 100 ms. Solid dots indicate the new values. Initial position is 4 mm.",225,<>
    {arrow(73,184,73,18,ink,false,1.4)}{arrow(73,133,399,133,ink,false,1.4)}
    {label(94,22,'mm/s',ink,'start')}
    {label(60,48,'+50',ink,'end')}{label(60,139,'0',ink,'end')}{label(60,175,'−20',ink,'end')}
    {path('M73 43H185 M185 169H353 M353 133H380',2.4,red)}
    {path('M185 43V190 M353 133V190 M73 184V190',1,gray,'none','5 4')}
    {circle(73,43,4,red,red)}{circle(185,43,4,paper,red)}{circle(185,169,4,red,red)}
    {circle(353,169,4,paper,red)}{circle(353,133,4,red,red)}
    {label(73,211,'0')}{label(185,211,'40')}{label(353,211,'100')}{label(379,118,'ms')}
  </>)
} satisfies PairDrawings
