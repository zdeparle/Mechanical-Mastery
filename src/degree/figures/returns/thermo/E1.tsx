import {drawing,type PairDrawings,ink,wash,red,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Mechanical load on the piston',
    'Air at 100 kPa absolute acts above a stationary piston. The downward mechanical load of 80 N includes the piston weight. Both faces have area 50 cm² and the lower gas pressure is unknown.',228,<>
      {path('M86 51 V198 H329 V51',3)}
      {rect(88,108,239,26,wash,ink)}
      {path('M198 108 V79 H217 V108',1.8,ink,wash)}
      {arrow(207.5,15,207.5,79)}
      {label(224,32,'80 N',red,'start',18)}
      {label(137,69,'air',ink,'middle',17)}{label(274,69,'100 kPa',ink,'middle',17)}
      {label(274,91,'absolute',ink,'middle',16)}
      {label(208,127,'50 cm²',ink,'middle',17)}
      {label(208,173,'gas below',ink,'middle',18)}
    </>)
} satisfies PairDrawings
