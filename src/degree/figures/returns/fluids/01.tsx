import {drawing,type PairDrawings,ink,wash,gray,motion,path,rect,label,arrow,hatch} from '../../Ink'

export default {
  a:drawing('Motion of the two oil boundaries',
    'Two parallel plates are 0.40 mm apart with Newtonian oil between them. Both move right. In this view the upper plate moves at 1.1 m/s and the lower one at 0.30 m/s.',212,<>
      {rect(102,56,287,98,wash,'none')}
      {hatch(102,43,287,13,11)}{hatch(102,154,287,13,11)}
      {arrow(236,26,368,26,motion)}{arrow(236,188,272,188,motion)}
      {label(220,32,'1.1 m/s',motion,'end',18)}{label(220,194,'0.30 m/s',motion,'end',18)}
      {path('M46 56 H94 M46 154 H94 M52 56 V154',1,gray)}
      {path('M49 65 L52 56 L55 65 Z M49 145 L52 154 L55 145 Z',1,ink,ink)}
      {label(52,111,'0.40 mm',ink,'middle',17)}
      {label(246,97,'oil',ink,'middle',18)}{label(246,125,'0.050 Pa·s',ink,'middle',17)}
    </>)
} satisfies PairDrawings
