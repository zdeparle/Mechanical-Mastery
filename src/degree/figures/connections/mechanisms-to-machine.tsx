import {drawing,ink,wash,red,gray,inside,path,rect,label,axis,arrow,support,type PairDrawings} from '../Ink'

export default {
  b:drawing('Radial load on the brush shaft',
    'In the radial load plane, drawn with the force downward, A and B are 500 mm apart. The 6.00 kN force acts between the bearings, 300 mm from A. The ratings are 12.0 kN at A and 21.6 kN at B.',236,<>
      {rect(21,75,378,16,wash)}
      {axis(14,83,406,83)}
      {support(45,91)}
      {support(375,91,true)}
      {arrow(243,15,243,74,red)}
      {label(261,38,'6.00 kN',red,'start')}
      {label(44,31,'A',ink)}
      {label(85,60,'C = 12.0 kN',inside)}
      {label(375,31,'B',ink)}
      {label(337,60,'C = 21.6 kN',inside)}
      {path('M45 132 V221 M375 132 V221 M243 99 V166 M45 160 H243 M45 215 H375',1,gray)}
      {path('M53 157 L45 160 L53 163 Z M235 157 L243 160 L235 163 Z M53 212 L45 215 L53 218 Z M367 212 L375 215 L367 218 Z',1,gray,gray)}
      {label(144,150,'300 mm')}
      {label(210,205,'500 mm')}
    </>),
} satisfies PairDrawings
