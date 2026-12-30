import {drawing,type PairDrawings,ink,wash,green,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Two stations with a buffer',
    'A can start 100 blanks per hour and passes 80% on to B via the buffer. B can process 70 pieces per hour and accepts 90%. No realized flow or rate is drawn on any arrow.',169,<>
      {rect(20,35,119,92,wash,ink,5)}
      {rect(282,35,119,92,wash,ink,5)}
      {label(80,68,'A',ink,'middle',20)}{label(341,68,'B',ink,'middle',20)}
      {label(80,99,'100 / h',ink,'middle',18)}
      {label(341,99,'70 / h',ink,'middle',18)}
      {path('M184 77 V101 H237 V77 M192 92 H228 M192 85 H228',1.5)}
      {arrow(140,77,178,77,green,true)}{arrow(243,77,280,77,green,true)}
      {label(212,59,'buffer',ink,'middle',16)}
      {label(80,154,'80% pass',green,'middle',17)}{label(341,154,'90% accepted',green,'middle',17)}
    </>)
} satisfies PairDrawings
