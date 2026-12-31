import {drawing,ink,wash,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Two edges at one grid corner',
  'One generic formed patch lies in its local tangent plane. Vectors a and b start at the same marked corner. The axes x and y are perpendicular. The sketch omits component values, gauges and auxiliary constructions.',222,<>
    {path('M142 185 L329 147 L379 38 L192 76 Z',1.8,ink,wash)}
    {arrow(142,185,329,147,inside,false,2.3)}
    {arrow(142,185,192,76,inside,false,2.3)}
    {circle(142,185,3.3,ink)}
    {label(239,191,'a',inside,'middle',20)}
    {label(139,122,'b',inside,'middle',20)}
    {label(256,123,'grid patch',ink,'middle',16)}
    {arrow(38,164,107,164,ink,true,1.65)}
    {arrow(38,164,38,95,ink,true,1.65)}
    {label(110,187,'x',ink,'middle',18)}
    {label(38,78,'y',ink,'middle',18)}
    {label(105,42,'tangent plane',ink,'middle',17)}
  </>)
