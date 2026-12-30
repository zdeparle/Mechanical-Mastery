import {drawing,type PairDrawings,ink,paper,wash,red,green,rect,circle,label,arrow} from '../../Ink'

export default {
  b:drawing('Refrigerator between reservoirs',
    'A reversible cyclic refrigerator takes 9 kW of heat from the 270 K reservoir and rejects heat to the 315 K reservoir. Work enters the refrigerator. No work or rejection rate is given.',265,<>
      {rect(109,14,198,40,wash,ink,5)}
      {rect(109,210,198,40,wash,ink,5)}
      {label(208,40,'315 K',ink,'middle',19)}
      {label(208,238,'270 K',ink,'middle',19)}
      {circle(208,132,44,paper,ink,1.8)}
      {label(208,139,'cycle',ink,'middle',18)}
      {arrow(208,88,208,55,red)}
      {arrow(208,210,208,178,green)}
      {arrow(38,132,162,132,ink,true)}
      {label(100,114,'work',ink,'middle',17)}
      {label(236,199,'9 kW',green,'start',18)}
    </>)
} satisfies PairDrawings
