import {drawing,type PairDrawings,ink,wash,rect,circle,label,axis,span,support} from '../../Ink'

export default {
  a:drawing('Common pin above the base',
    'Ground pivot B is 70 mm to the right of A. The 50 mm link from A meets the 40 mm link from B at C above the base. Only the three given lengths are shown.',246,<>
      {axis(36,170,375,170)}
      <g transform="translate(70 170) rotate(-34.047732)">{rect(-10,-10,215,20,wash,ink,10)}</g>
      <g transform="translate(343 170) rotate(-135.584691)">{rect(-10,-10,176,20,wash,ink,10)}</g>
      {circle(231.571,60.823,6)}
      {support(70,170)}{support(343,170)}
      {label(231.571,36,'C',ink,'middle',19)}
      {label(44,175,'A',ink,'middle',19)}{label(370,175,'B',ink,'middle',19)}
      {label(122,97,'50 mm',ink,'middle',18)}{label(322,97,'40 mm',ink,'middle',18)}
      {span(70,343,230,202,'70 mm')}
    </>)
} satisfies PairDrawings
