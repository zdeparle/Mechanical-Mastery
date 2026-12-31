import {drawing,ink,paper,wash,gray,motion,inside,path,rect,label,arrow} from '../../Ink'

export default drawing('Bellows and connector',
  'A movable end plate bounds the flexible bellows marked V. The gas space continues past the edge of the indicated volume into a rigid connector marked D. The drawing gives neither volume to scale.',195,<>
    {path('M54 53 l18 12 18 -12 18 12 18 -12 18 12 18 -12 18 12 18 -12 18 12 18 -12 V85 H380 V115 H234 V147 l-18 -12 -18 12 -18 -12 -18 12 -18 -12 -18 12 -18 -12 -18 12 -18 -12 -18 12 Z',1.8,ink,wash)}
    {rect(40,47,14,106,paper)}
    {path('M234 85 V115',1.25,gray,'none','5 4')}
    {path('M310 58 V79',1.1)}
    {label(141,107,'V',inside,'middle',19)}
    {label(310,107,'D',inside,'middle',19)}
    {label(137,31,'bellows',ink,'middle',17)}
    {label(309,45,'connector',ink,'middle',17)}
    {label(133,182,'stroke',ink,'middle',17)}
    {arrow(48,177,15,177,motion,true,1.5)}
    {arrow(48,177,81,177,motion,true,1.5)}
  </>)
