import {drawing,ink,paper,wash,path,rect,label,arrow,hatch} from '../../Ink'

export default drawing('Compression direction',
  'A rod drives a platen horizontally against a compliant stop backed by a fixed plate. The positive x axis points right, in the direction of compression.',196,<>
    {hatch(347,36,20,125,10)}
    {rect(173,61,174,77,wash,ink,6)}
    {rect(146,42,27,115,paper,ink)}
    {rect(43,91,103,17,wash)}
    {path('M35 80 H74 V90 H35 M35 109 H74 V119 H35',1.7)}
    {arrow(42,50,125,50,ink,true,1.7)}
    {label(82,35,'+x',ink,'middle',18)}
    {label(259,95,'compliant',ink,'middle',17)}
    {label(259,119,'stop',ink,'middle',18)}
    {label(141,180,'platen',ink,'middle',17)}
    {label(264,45,'compression',ink,'middle',16)}
  </>)
