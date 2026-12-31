import {drawing,ink,paper,wash,motion,inside,path,rect,label,axis,arrow} from '../../Ink'

export default drawing('Movable ram over the plate',
  'A vertical ram approaches a horizontal plate. The illustrated point of contact is arbitrary. The positive z direction is upward. The x and y directions span the plate in a right-handed frame.',214,<>
    {path('M131 144 L202 87 H397 L326 144 Z',1.75,ink,wash)}
    {path('M131 144 V156 H326 L397 99 V87 M326 144 V156',1.6)}
    {axis(262,18,262,135)}
    {rect(239,17,46,45,paper)}
    {rect(254,62,16,42,wash)}
    {rect(238,104,48,11,paper)}
    {arrow(218,43,218,80,motion,true,1.75)}
    {label(343,45,'ram',ink,'middle',18)}
    {label(276,185,'rigid plate',ink,'middle',17)}
    {arrow(28,136,28,59,ink,true,1.6)}
    {arrow(28,136,102,136,ink,true,1.6)}
    {arrow(28,136,99,79,ink,true,1.6)}
    {label(113,141,'x',inside,'middle',18)}
    {label(110,75,'y',inside,'middle',18)}
    {label(28,43,'z',inside,'middle',18)}
  </>)
