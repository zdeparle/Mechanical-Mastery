import {drawing,arrow,axis,hatch,label,rect,span,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("A plank on smooth pads",
    "Two separate pads support the plank at 0 and 1 m. The 90 N load acts downward at the station marked 1.2 m.",173,<>
    {rect(32,78,355,16)}
    {[60,320].map(x=><g key={x}>{rect(x-14,94,28,18,wash,ink,3)}{hatch(x-23,112,46,9)}{axis(x,71,x,132)}</g>)}
    {arrow(372,21,372,77)}{label(353,48,'90 N',red,'end')}{axis(372,84,372,132)}
    {label(60,153,'x = 0')}{label(315,153,'1 m')}{label(376,153,'1.2 m')}
  </>),
  b:drawing("Beam weight and separate point load",
    "The uniform beam spans 3 m. It weighs 180 N. A separate downward force of 120 N acts 0.5 m from the right end.",200,<>
    {rect(42,88,336,23)}{label(151,76,'uniform beam, 180 N')}
    {arrow(322,18,322,87)}{label(306,40,'120 N',red,'end')}
    {span(322,378,58,84,'0.5 m')}{rect(28,111,28,17)}{rect(364,111,28,17)}
    {hatch(21,128,42,11)}{hatch(357,128,42,11)}{span(42,378,178,143,'3 m')}
  </>)
} satisfies PairDrawings
