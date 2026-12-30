import {drawing,type PairDrawings,ink,wash,motion,path,circle,label,axis,arrow,span} from '../../Ink'

export default {
  a:drawing('Accelerating point on a link',
    'A detail of the link shows two material points in its plane of motion. Its ends lie outside this view. The mass center G lies 0.25 m to the right of the marked material point A. The arrow at A indicates a 3 m/s² upward acceleration.',194,<>
      {path('M38 80 H367 L361 100 L373 116 L367 138 H38 L44 116 L32 100 Z',1.8,ink,wash)}
      {axis(24,109,342,109)}
      {arrow(92,109,92,20,motion)}
      {label(108,41,'3 m/s²',motion,'start',18)}
      {circle(92,109,4,ink)}{label(72,115,'A',ink,'middle',18)}
      {circle(272,109,8)}{path('M272 101 A8 8 0 0 1 280 109 H272 Z M272 117 A8 8 0 0 1 264 109 H272 Z',1,ink,ink)}
      {label(294,116,'G',ink,'middle',18)}
      {label(301,41,'α = −2 rad/s²',ink,'middle',17)}
      {span(92,272,181,124,'0.25 m')}
    </>)
} satisfies PairDrawings
