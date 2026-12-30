import {drawing,arrow,hatch,label,path,rect,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two ties before the load is applied",
    "The guided plate hangs below fixed supports. The first tie is taut. The curve in the other tie represents its 0.5 mm of initial slack, exaggerated.",196,<>
    {hatch(79,23,262,13)}{rect(69,142,282,21)}
    {path('M134 36V142 M286 36C248 71 323 111 286 142',2)}
    {[62,358].map(x=><g key={x}>{rect(x-3,84,6,99)}{rect(x-7,134,14,37)}</g>)}
    {label(117,88,'taut',ink,'end')}{label(256,83,'0.5 mm',ink,'end')}{label(256,109,'slack',ink,'end')}
    {label(210,186,'plate')}
  </>),
  b:drawing("Initial platen and stack clearances",
    "The platen initially touches stack A. Stack B is below it with 0.20 mm clearance, enlarged here. The arrow locates the centered load.",235,<>
    {arrow(210,10,210,55)}{label(224,38,'32 kN',red,'start')}
    {rect(61,56,298,19)}
    {[62,358].map(x=><g key={x}>{rect(x-4,31,8,110)}{rect(x-8,48,16,34)}</g>)}
    {rect(91,75,64,106)}{rect(265,112,64,69)}{hatch(54,181,312,12)}
    {path('M248 75V112 M242 75H254 M242 112H261',1,gray)}{label(233,103,'0.20 mm',ink,'end')}
    {label(123,145,'A')}{label(297,154,'B')}
    {label(123,221,'50 kN/mm')}{label(297,221,'30 kN/mm')}
  </>)
} satisfies PairDrawings
