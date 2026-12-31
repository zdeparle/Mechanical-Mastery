import {drawing,ink,paper,wash,red,inside,path,rect,label,axis,arrow} from '../../Ink'

export default drawing('Gauges on the coupon',
  'The tensile axis is horizontal. In this side view, longitudinal gauges lie on face A and the opposite face at equal distances from the center. A transverse gauge is centered at mid-thickness on the visible side.',211,<>
    {rect(77,54,266,100,wash)}
    {axis(69,104,351,104)}
    {rect(179,47,62,7,paper,inside)}
    {rect(179,154,62,7,paper,inside)}
    {rect(206,86,8,36,paper,inside)}
    {arrow(77,104,13,104,red)}
    {arrow(343,104,407,104,red)}
    {label(210,32,'face A',inside,'middle',17)}
    {label(210,186,'opposite face',inside,'middle',17)}
    {path('M220 96 L231 78',1.25)}
    {label(285,83,'transverse',ink,'middle',16)}
    {label(72,32,'tension',red,'middle',17)}
  </>)
