import {drawing,type PairDrawings,ink,paper,wash,gray,inside,path,rect,circle,label,hatch,hub} from '../../Ink'

export default {
  a:drawing('Belt tangent to the drive hub',
    'The slider moves with the taut, nonslipping belt. The belt runs on a 60 mm radius hub about the fixed flywheel axis. The large outer circle represents the flywheel, whose inertia is 0.018 kg·m².',226,<>
      {circle(113,112,93,wash,ink,1.8)}
      {circle(113,112,80,paper,gray,1)}
      {circle(113,112,47,wash,ink,1.7)}
      {hub(113,112,15)}
      {path('M275 65 H113 A47 47 0 1 0 113 159 H196',3,inside)}
      {rect(275,42,112,46,paper,ink,5)}{hatch(257,89,149,10,10)}
      {label(330,71,'slider',ink,'middle',18)}
      {path('M125 104 L153.7 88.5 L263 88.5',1.6)}
      {path('M143 91 L153.7 88.5 L146 97 Z',1,ink,ink)}
      {label(216,117,'60 mm',ink,'start',17)}
      {label(289,145,'flywheel',ink,'middle',16)}
      {label(289,170,'0.018 kg·m²',ink,'middle',18)}
      {label(232,44,'belt',inside,'middle',17)}
    </>)
} satisfies PairDrawings
