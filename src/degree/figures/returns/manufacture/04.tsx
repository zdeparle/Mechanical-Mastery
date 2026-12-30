import {drawing,type PairDrawings,ink,wash,gray,inside,path,circle,label} from '../../Ink'

export default {
  a:drawing('Section at the bracket bend',
    'The bracket turns 90° about a 4 mm inside radius. Sheet thickness is 2 mm. The dashed path is the specified neutral line 0.35 of the thickness from the inner face. Straight runs beyond the tangencies total 83 mm and are shortened here.',259,<>
      {path('M39 45 H196 A72 72 0 0 1 268 117 V210 H244 V117 A48 48 0 0 0 196 69 H39 Z',1.8,ink,wash)}
      {path('M39 60.6 H196 A56.4 56.4 0 0 1 252.4 117 V210',2,inside,'none','6 4')}
      {path('M196 32 V117 H282 M196 117 L229.94 83.06',1.15,gray)}
      {path('M219.8 88.96 L229.94 83.06 L224.04 93.2 Z',1,ink,ink)}
      {path('M11 45 H39 M11 69 H39 M19 19 V45 M19 69 V95',1.1)}
      {path('M16 36 L19 45 L22 36 Z M16 78 L19 69 L22 78 Z',1,ink,ink)}
      {label(53,100,'2 mm',ink,'middle',17)}
      {path('M196 142 V117 M196 136 A19 19 0 0 1 177 117',1.1)}
      {label(161,145,'90°',ink,'middle',17)}
      {label(140,122,'4 mm',ink,'middle',17)}
      {path('M152 26 L139 60.6 M165 118 L196 117 M252.4 162 H305',1.2,gray)}
      {circle(252.4,162,2.2,inside)}
      {label(117,23,'neutral line',inside,'middle',16)}
      {label(350,157,'0.35 of',inside,'middle',16)}
      {label(350,180,'thickness',inside,'middle',16)}
      {label(210,239,'straight runs total 83 mm',ink,'middle',16)}
    </>)
} satisfies PairDrawings
