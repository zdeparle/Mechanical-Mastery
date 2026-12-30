import {drawing,type PairDrawings,ink,paper,wash,red,green,path,rect,circle,label,arrow} from '../../Ink'

export default {
  b:drawing('Meter and heated branch',
    'The 1.50 kg/s supply splits into two branches. The upper meter reads 0.90 kg/s. The lower branch receives 15 kW of heat. Neither the lower flow rate nor the temperature rise is labeled.',215,<>
      {path('M22 108 H139 V51 H393 M139 108 V165 H393',1.9)}
      {circle(139,108,3.2,ink)}
      {circle(247,51,22,paper,ink,1.8)}
      {label(247,58,'M',ink,'middle',19)}
      {arrow(36,108,87,108,green,true,2.1)}
      {arrow(315,51,368,51,green,true,2.1)}
      {arrow(315,165,368,165,green,true,2.1)}
      {rect(207,148,80,34,wash,ink,4)}
      {arrow(247,102,247,145,red)}
      {label(75,91,'1.50 kg/s',green,'middle',17)}
      {label(321,32,'0.90 kg/s',green,'middle',17)}
      {label(270,123,'15 kW',red,'start',18)}
      {label(174,34,'meter',ink,'middle',16)}
    </>)
} satisfies PairDrawings
