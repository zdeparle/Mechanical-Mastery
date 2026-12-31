import {drawing,ink,paper,wash,gray,path,rect,circle,label,axis,arrow,support} from '../../Ink'

export default drawing('Stepped shaft and cut axes',
  'A schematic elevation shows a solid shaft with a reduced diameter between its two radial supports. Its centerline is x. A separate end view shows y and z perpendicular through a section. No moment profile or cut is selected.',216,<>
    {path('M21 75 H140 V79 H214 V75 H275 V139 H214 V135 H140 V139 H21 Z',1.9,ink,wash)}
    {path('M140 79 V135 M214 79 V135',1.15,gray)}
    {axis(11,107,300,107)}
    {rect(30,70,15,74,paper)}
    {rect(250,70,15,74,paper)}
    {[37.5,257.5].map((x,i)=><g key={x}>{support(x,155,Boolean(i))}{path('M'+x+' 144v7')}</g>)}
    {arrow(235,51,282,51,ink,true,1.6)}{label(296,57,'x',ink,'middle',18)}
    {label(75,38,'shaft',ink,'middle',17)}
    {path('M70 43 V75',1.2,gray)}
    {label(144,198,'supports',ink,'middle',17)}
    {circle(354,107,38,wash)}
    {arrow(354,107,408,107,ink,true,1.65)}
    {arrow(354,107,354,46,ink,true,1.65)}
    {label(401,86,'y',ink,'middle',18)}
    {label(355,32,'z',ink,'middle',18)}
    {label(354,176,'end view',ink,'middle',16)}
  </>)
