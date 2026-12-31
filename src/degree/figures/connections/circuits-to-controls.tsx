import {drawing,ink,paper,inside,path,circle,label,type PairDrawings} from '../Ink'

export default {
  a:drawing('Pottery wheel sensor and buffer',
    'A sinusoidal voltage source at 30 rad/s drives a series 2.50 kΩ resistor. The ideal buffer reads the node above the grounded 8.0 μF capacitor.',216,<>
      {path('M54 81 V54 H109 l6 -10 9 20 9 -20 9 20 9 -20 9 20 6 -10 H286',1.8)}
      {circle(54,106,25,paper)}
      {label(28,73,'+')}
      {label(28,153,'−')}
      {path('M37 106 C44 85 48 85 54 106 C60 127 64 127 71 106',1.8,inside)}
      {circle(221,54,3.5,ink)}
      {path('M54 131 V166 H221 V113 M221 54 V99 M221 166 V177 M206 177 H236 M211 184 H231 M217 191 H225',1.8)}
      {path('M199 99 H243 M199 113 H243',2.5)}
      {path('M286 24 V84 L349 54 Z',1.8,ink,paper)}
      {path('M349 54 H393',1.8)}
      {circle(397,54,4,paper)}
      {label(138,26,'2.50 kΩ')}
      {label(169,111,'8.0 μF',inside,'end')}
      {label(315,111,'Ideal buffer')}
      {label(54,196,'30 rad/s',inside)}
      {label(383,36,'Out')}
    </>),
} satisfies PairDrawings
