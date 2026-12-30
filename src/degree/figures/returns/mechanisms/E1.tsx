import {drawing,type PairDrawings,ink,paper,wash,rect,circle,label,axis,span,support} from '../../Ink'

export default {
  b:drawing('Adjustable pivots before approach',
    'The adjustable supports start 40 mm apart. A 95 mm link from the left pivot and a 62 mm link from the right pivot join at the free pin. Only the initial span is depicted.',254,<>
      {axis(37,175,217,175)}
      <g transform="translate(68 175) rotate(-26.844313)">{rect(-9,-9,284,18,wash,ink,9)}</g>
      <g transform="translate(180 175) rotate(-43.782151)">{rect(-9,-9,191.6,18,paper,ink,9)}</g>
      {circle(305.335,54.883,6)}
      {support(68,175)}{support(180,175)}
      {label(305,29,'free pin',ink,'middle',17)}
      {label(138,105,'95 mm',ink,'middle',18)}
      {label(298,136,'62 mm',ink,'middle',18)}
      {span(68,180,239,207,'40 mm')}
    </>)
} satisfies PairDrawings
