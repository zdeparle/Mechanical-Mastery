import {drawing,ink,paper,wash,red,path,rect,circle,label,arrow,hatch} from '../../Ink'

export default drawing('Lift coordinates',
  'A follower moves vertically in guides under a downward weight of 100 N. A cam translates horizontally beneath it. Positive x points right and positive y points up. Only a short section of the cam face is visible.',237,<>
    {path('M59 154 L52 164 L66 174 L52 184 L59 194 H361 L354 184 L368 174 L354 164 L361 154 Q210 168 59 154 Z',1.75,ink,wash)}
    {rect(201,63,18,87,paper)}
    {rect(179,54,62,9,wash)}
    {circle(210,150,11,paper)}
    {circle(210,150,3,ink)}
    {hatch(181,93,16,32)}
    {hatch(223,93,16,32)}
    {arrow(210,11,210,53,red)}
    {label(261,29,'100 N',red,'middle',17)}
    {label(110,111,'follower',ink,'middle',17)}
    {arrow(302,136,302,76,ink,true,1.6)}
    {label(330,85,'+y',ink,'middle',18)}
    {label(210,184,'cam',ink,'middle',17)}
    {arrow(88,214,219,214,ink,true,1.65)}
    {label(247,221,'+x',ink,'middle',18)}
  </>)
