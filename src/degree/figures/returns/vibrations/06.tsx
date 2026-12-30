import {drawing,type PairDrawings,ink,wash,gray,inside,path,rect,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('Two unbalances in one plane',
    'The thin rotor is shown end on. The given unbalance vectors, 72 and 96 g·mm, are a quarter turn apart. The dashed circle marks the permitted 40 mm correction radius. The vectors have a scale independent of that radius.',257,<>
      {circle(128,129,106,wash)}
      {path('M216 129 A88 88 0 1 1 40 129 A88 88 0 1 1 216 129',1.5,gray,'none','6 4')}
      {path('M128 114 H143 V129',1.2)}
      {arrow(128,129,128,75,inside,false,2.4)}
      {arrow(128,129,200,129,inside,false,2.4)}
      {circle(128,129,3,ink)}
      {path('M128 129 L190.23 191.23 H245',1.2)}
      {path('M180 185.5 L190.23 191.23 L184.5 181 Z',1,ink,ink)}
      {label(128,65,'72 g·mm',inside,'middle',17)}
      {label(251,135,'96 g·mm',inside,'start',18)}
      {label(251,198,'40 mm',ink,'start',18)}
      {label(251,222,'radius',gray,'start',16)}
    </>),
  b:drawing('Equal masses at opposite ends',
    'A side view contains the shaft axis and the two mass positions. One mass lies above the axis at the left end and the other below at the right. Their radial distances are equal and their axial stations are distinct.',225,<>
      {rect(53,101,309,24,wash,ink,4)}
      {path('M102 113 V44 M313 113 V182',2)}
      {circle(102,44,10,wash)}{circle(313,182,10,wash)}
      {axis(21,113,399,113)}
      {circle(102,113,3,ink)}{circle(313,113,3,ink)}
      {label(83,39,'m',ink,'end',18)}
      {label(331,187,'m',ink,'start',18)}
      {path('M118 44 H145 V112 M298 182 H270 V113',1,gray)}
      {path('M142 53 L145 44 L148 53 Z M142 104 L145 113 L148 104 Z M267 122 L270 113 L273 122 Z M267 173 L270 182 L273 173 Z',1,ink,ink)}
      {label(159,85,'r',ink,'middle',18)}
      {label(253,155,'r',ink,'middle',18)}
      {label(302,50,'180° apart',ink,'middle',17)}
      {label(143,206,'axis in side view',gray,'middle',16)}
    </>)
} satisfies PairDrawings
