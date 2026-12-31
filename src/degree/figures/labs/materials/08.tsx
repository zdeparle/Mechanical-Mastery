import {drawing,ink,paper,wash,motion,inside,path,rect,label,arrow,span,hatch} from '../../Ink'

export default drawing('Gauge and crosshead',
  'A tensile coupon runs between a fixed grip and a moving crosshead. Marks bound the 50.00 mm gauge length within a uniform section of area 10.00 mm². The arrow X marks positive crosshead travel.',210,<>
    {hatch(20,71,23,76)}
    {rect(43,79,52,60,wash)}
    {rect(305,79,52,60,wash)}
    {path('M95 85 H111 Q127 85 132 97 H268 Q273 85 289 85 H305 V133 H289 Q273 133 268 121 H132 Q127 133 111 133 H95 Z',1.65,ink,paper)}
    {path('M134 90 V128 M266 90 V128',1.9,inside)}
    {span(134,266,60,85,'50.00 mm')}
    {label(200,151,'coupon gauge',inside,'middle',17)}
    {label(200,181,'10.00 mm²',ink,'middle',17)}
    {label(331,54,'crosshead',ink,'middle',17)}
    {arrow(333,25,395,25,motion,false,1.85)}
    {label(315,30,'X',motion,'middle',18)}
    {path('M357 109 H396',2)}
  </>)
