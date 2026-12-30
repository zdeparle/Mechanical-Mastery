import {drawing,type PairDrawings,ink,paper,wash,path,circle,label,axis,span} from '../../Ink'

export default {
  a:drawing('Circular cut in a plate',
    'The fixed axis passes through the plate normal to this view. The removed disk has radius 0.10 m. Its center lies 0.40 m from the fixed axis.',217,<>
      {path('M53 24 H228 Q240 24 251 30 L358 65 Q384 75 384 111 V148 A18 18 0 0 1 366 166 H53 A18 18 0 0 1 35 148 V42 A18 18 0 0 1 53 24 Z',1.6,ink,wash)}
      {circle(288,95,45,paper,ink,2)}
      {axis(58,95,363,95)}{axis(108,62,108,151)}{axis(288,41,288,151)}
      {circle(108,95,7)}{circle(108,95,2.5,ink)}
      {label(108,52,'fixed axis',ink,'middle',17)}
      {circle(288,95,2,ink)}
      {path('M288 95 L319.82 63.18 L339 44 H399',1.3)}
      {path('M310 68.7 L319.82 63.18 L314.3 73 Z',1,ink,ink)}
      {label(350,32,'0.10 m',ink,'middle',17)}
      {span(108,288,202,153,'0.40 m')}
    </>)
} satisfies PairDrawings
