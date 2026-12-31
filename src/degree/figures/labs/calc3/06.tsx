import {drawing,ink,green,path,circle,label,arrow} from '../../Ink'

export default drawing('Flow in service',
  'The service inlet carries 6 L/min and divides into two branches. The upper branch x has a limit of 3.5 L/min. The lower branch y has a limit of 5 L/min. Arrow lengths are schematic.',187,<>
    {path('M24 89 H149 M149 31 V147 M149 31 H389 M149 147 H389',2.3)}
    {circle(149,89,4,ink)}
    {arrow(49,89,105,89,green)}
    {arrow(184,31,245,31,green)}
    {arrow(184,147,245,147,green)}
    {label(75,52,'total flow',ink,'middle',17)}
    {label(75,116,'6 L/min',ink,'middle',17)}
    {label(306,58,'x limit',ink,'middle',17)}
    {label(306,83,'3.5 L/min',ink,'middle',17)}
    {label(306,110,'y limit',ink,'middle',17)}
    {label(306,135,'5 L/min',ink,'middle',17)}
  </>)
