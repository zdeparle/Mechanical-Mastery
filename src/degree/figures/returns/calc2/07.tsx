import {drawing,arrow,label,path,rect,span,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pan marks for two equal test masses",
    "The pan originally balances at 40 cm. Matching test masses are added at the 10 and 60 cm stations. The new balance point is unmarked.",182,<>
    {rect(21,99,378,16)}
    {[75,345].map(x=><g key={x}>{rect(x-18,65,36,34,wash,ink,4)}{path(`M${x-8} 65v-5h16v5`,1.4)}</g>)}
    {label(210,33,'equal test masses')}
    {path('M75 115V132 M237 95V132 M345 115V132',1.7)}
    {label(75,155,'10 cm')}{label(237,155,'40 cm')}{label(345,155,'60 cm')}
    {label(237,85,'original balance',red)}
  </>),
  b:drawing("Downward loading along an edge",
    "A distributed load acts downward along a 3 m edge. The arrows show the prescribed linear variation. Distances run from its left end.",213,<>
    {rect(57,129,306,13)}
    {path('M57 93L363 39',1.7,red)}
    {[0,1,2,3,4,5,6].map(i=><g key={i}>{arrow(57+51*i,93-9*i,57+51*i,129,red,false,1.5)}</g>)}
    {label(165,32,'(4 + 2x) kN/m',red)}
    {span(57,363,185,148,'3 m')}{label(39,164,'0')}{label(385,161,'x')}
  </>)
} satisfies PairDrawings
