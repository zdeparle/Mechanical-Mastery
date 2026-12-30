import {drawing,type PairDrawings,ink,paper,wash,red,path,rect,circle,label} from '../../Ink'

export default {
  b:drawing('Two pressure references',
    'The first instrument reads −18 kPa at the process port relative to the chamber. The chamber instrument reads +26 kPa relative to local air at 96 kPa absolute.',226,<>
      {rect(28,62,365,144,wash,ink,10)}
      {rect(49,111,176,73,paper,ink,4)}
      {label(126,154,'process port',ink,'middle',17)}
      {label(319,190,'chamber',ink,'middle',17)}
      {label(133,35,'air 96 kPa absolute',ink,'middle',17)}
      {circle(225,147,20,paper,ink,1.7)}
      {circle(313,62,20,paper,ink,1.7)}
      {path('M211 147 H221 M216 142 V152 M229 147 H239 M308 71 H318 M313 66 V76 M308 53 H318',1.8,red)}
      {label(305,153,'−18 kPa',red,'middle',17)}
      {label(313,109,'+26 kPa',red,'middle',17)}
    </>)
} satisfies PairDrawings
