import {drawing,arrow,circle,label,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Paired response measurements",
    "The two settings share the x value of 2. Their y values have opposite signs. The response is recorded at each point separately.",222,<>
    {arrow(32,110,351,110,ink,true,1.4)}{arrow(107,205,107,13,ink,true,1.4)}
    {label(368,116,'x')}{label(90,24,'y')}
    {circle(157,35,5,red,red)}{circle(157,185,5,red,red)}
    {label(176,40,'(2, 3)   E = 41',ink,'start')}{label(176,191,'(2, −3)   E = 59',ink,'start')}
  </>)
} satisfies PairDrawings
