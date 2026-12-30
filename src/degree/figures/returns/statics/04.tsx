import {drawing,arrow,axis,hatch,label,path,rect,span,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Bench loads and bearing stations",
    "The pads are at 0 and 1.2 m. The weight of 240 N acts down at 0.50 m. P acts down at the 1.50 m station.",175,<>
    {rect(20,82,382,16)}{arrow(152,18,152,81)}{label(168,51,'240 N',red,'start')}{arrow(372,18,372,81)}{label(355,51,'P',red)}
    {[42,306].map(x=><g key={x}>{rect(x-14,98,28,16,wash,ink,4)}{hatch(x-23,114,46,10)}</g>)}
    {[42,152,306,372].map(x=><g key={x}>{axis(x,87,x,136)}</g>)}
    {label(42,159,'x = 0')}{label(152,159,'0.50 m')}{label(306,159,'1.2 m')}{label(372,159,'1.50 m')}
  </>),
  b:drawing("Plank loaded by weight and a couple",
    "Two pads lie 0.80 m apart. An 80 N weight acts midway. The curved arrow denotes the applied counterclockwise couple.",216,<>
    {rect(45,103,330,14)}
    {[70,350].map(x=><g key={x}>{rect(x-12,117,24,17,wash,ink,3)}{hatch(x-21,134,42,10)}</g>)}
    {span(70,350,192,148,'0.80 m')}
    {arrow(210,20,210,102)}{label(194,59,'80 N',red,'end')}
    {path('M330 53A28 28 0 1 0 302 81',2,red)}{path('M305 81L295 76V86Z',1.3,red,red)}{label(370,47,'40 N·m',red)}
  </>)
} satisfies PairDrawings
