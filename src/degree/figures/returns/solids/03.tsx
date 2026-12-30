import {drawing,arrow,hatch,label,path,rect,span,ink,motion,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Heated rod before contact",
    "The initial gap to the stop is 0.14 mm. The stop moves 0.08 mm left. The separate arrow denotes free growth. Motions and gap are exaggerated.",219,<>
    {hatch(31,48,18,103)}{rect(49,82,191,39)}{hatch(296,56,18,87)}
    {span(240,296,32,52,'0.14 mm')}
    {label(213,68,'rod')}{label(327,125,'stop',ink,'start')}
    {arrow(396,87,316,87,motion,true)}{label(356,73,'0.08 mm',motion)}
    {arrow(90,161,241,161,motion,true)}{label(166,192,'free growth 0.52 mm',motion)}
  </>),
  b:drawing("Rod initially touching a stop",
    "The unloaded rod is fixed at the left face and just touches the unbonded stop at its right face. The original position is shown.",175,<>
    {hatch(42,29,19,100)}{rect(61,60,262,41)}{hatch(323,37,18,84)}
    {path('M61 60V101',4,ink)}{label(54,154,'fixed')}{label(324,154,'unbonded stop')}{label(192,86,'zero initial stress')}
  </>)
} satisfies PairDrawings
