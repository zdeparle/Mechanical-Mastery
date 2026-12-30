import {drawing,type PairDrawings,ink,wash,red,gray,inside,path,rect,label,arrow} from '../../Ink'

export default {
  b:drawing('Signed end rates on a rod',
    'Internal generation totals 18 W. The left face releases 25 W outward. At the right face the arrow is an outward positive reference only. The actual right rate has no stated sign.',177,<>
      {rect(113,54,198,76,wash,ink,4)}
      {path('M113 49 V135 M311 49 V135',2)}
      {arrow(113,92,32,92,red)}
      {arrow(311,92,389,92,inside,true)}
      {label(73,71,'25 W',red,'middle',18)}
      {label(213,86,'generation',ink,'middle',16)}
      {label(213,110,'18 W',ink,'middle',18)}
      {label(353,72,'+ out',inside,'middle',17)}
      {label(70,150,'left',gray,'middle',16)}
      {label(332,153,'reference',inside,'middle',16)}
    </>)
} satisfies PairDrawings
