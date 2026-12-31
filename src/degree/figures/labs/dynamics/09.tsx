import {drawing,ink,paper,wash,inside,path,rect,circle,label,axis,arrow,span} from '../../Ink'

export default drawing('Sensor stations on the carrier',
  'On the horizontal plate, sensor A lies 0.200 m left of the mass center G and B lies the same distance to the right. Their common baseline is the x axis. Positive y points up the page. No drive attachment position is given.',243,<>
    {path('M54 49 H367 L373 68 L363 91 L372 113 L363 136 L368 157 H54 L48 136 L57 113 L48 91 L58 68 Z',1.6,ink,wash)}
    {axis(25,109,398,109)}
    {axis(210,28,210,177)}
    {arrow(354,109,399,109,ink,true,1.65)}
    {arrow(210,80,210,18,ink,true,1.65)}
    {label(396,94,'x',ink,'middle',18)}
    {label(227,27,'y',ink,'middle',18)}
    {[98,322].map((x,i)=><g key={x}>
      {rect(x-13,96,26,26,paper,ink,4)}{circle(x,109,4,inside,inside)}
      {label(x,83,i?'B':'A',ink,'middle',19)}
    </g>)}
    {circle(210,109,8,paper)}{path('M210 101 A8 8 0 0 1 218 109 H210 Z M210 117 A8 8 0 0 1 202 109 H210 Z',1,ink,ink)}
    {label(228,135,'G',ink,'start',18)}
    {span(98,210,194,127,'0.200 m')}{span(210,322,194,127,'0.200 m')}
    {label(210,229,'carrier',ink,'middle',17)}
  </>)
