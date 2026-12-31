import {drawing,arrow,axis,circle,label,path,gray,ink,inside,paper,red,wash} from '../../Ink'

export default drawing("Positive signs at the balance",
  "The chord runs from the nose on the left toward the trailing edge on the right. Aft is the positive direction for the generic reference h. The separate sign symbols denote an upward normal force and a nose-up, clockwise pitch in this view. They do not locate an aerodynamic resultant.",240,<>
    {path('M51 151 Q84 123 182 129 Q287 135 380 151 Q254 153 155 157 Q60 160 51 151Z',1.8,ink,wash)}
    {axis(28,151,397,151)}
    {circle(199,151,5,paper,inside,2)}
    {path('M199 157 V182',1.3,inside)}
    {label(199,204,'h',inside,'middle',18)}
    {arrow(230,184,390,184,ink,true,1.6)}
    {label(310,207,'aft along chord',ink,'middle',16)}
    {label(61,181,'leading',ink)}
    {label(61,207,'edge',ink)}
    {arrow(71,95,71,18,red,true,2.1)}
    {label(92,45,'+ normal',red,'start',17)}
    {path('M261 78 A36 36 0 1 1 322 56',2,inside)}
    {path('M316 46 L322 56 L331 47',1.8,inside)}
    {label(339,92,'+ nose-up',inside,'middle',17)}
    {path('M24 107 H396',1,gray,'none','3 6')}
    {label(337,130,'glider',gray,'middle',16)}
  </>)
