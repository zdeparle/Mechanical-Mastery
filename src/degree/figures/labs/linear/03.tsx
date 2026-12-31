import {drawing,ink,paper,wash,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Bracket test frame',
  'At a bracket test point, positive horizontal and vertical axes apply to load in newtons and displacement in micrometers. The axes point right and up.',211,<>
    {path('M40 96 H117 L167 135 V175 H40',1.6,ink,wash)}
    {path('M40 96 l-8 12 16 12 -16 12 16 12 -16 12 8 19',1.6)}
    {circle(117,135,14,paper)}
    {arrow(117,135,117,34,ink,true,1.75)}
    {arrow(117,135,325,135,ink,true,1.75)}
    {circle(117,135,3.4,ink)}
    {label(132,47,'+ vertical',inside,'start',17)}
    {label(270,122,'+ horizontal',inside,'middle',17)}
    {label(79,198,'bracket',ink,'middle',17)}
    {label(292,164,'load in N',ink,'middle',16)}
    {label(292,189,'reading in μm',ink,'middle',16)}
  </>)
