import {drawing,type PairDrawings,ink,gray,green,motion,inside,path,label,arrow} from '../../Ink'

export default {
  a:drawing('Moving sampling plane',
    'The view looks along the edge of a sampling plane of area 0.030 m². The normal and the plane’s motion point downstream at right. The liquid moves at 5 m/s and the plane at 2 m/s.',222,<>
      {path('M28 30 H396 M28 185 H396',1.2,gray,'none','9 4')}
      {path('M225 45 V171',3.2,inside)}
      {arrow(38,108,188,108,green,true,2.3)}
      {arrow(225,72,285,72,motion)}
      {arrow(225,143,288,143,ink,true,1.5)}
      {label(111,90,'5 m/s',green,'middle',18)}
      {label(111,136,'liquid',green,'middle',17)}
      {label(299,78,'2 m/s',motion,'start',18)}
      {label(299,149,'normal',ink,'start',17)}
      {label(223,211,'plane  0.030 m²',inside,'middle',17)}
    </>)
} satisfies PairDrawings
