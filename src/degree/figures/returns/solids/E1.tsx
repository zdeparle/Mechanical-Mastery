import {drawing,arrow,axis,hatch,label,rect,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Three axial loads along the bar",
    "Stations run from left to right. The bar has axial forces at 0, 1 and 3 m. A separate mark locates the requested section at 2 m.",177,<>
    {rect(98,72,258,37)}{axis(98,48,98,131)}{axis(184,48,184,131)}{axis(270,48,270,131)}{axis(356,48,356,131)}
    {arrow(98,90,26,90)}{arrow(184,90,286,90)}{arrow(356,90,326,90)}
    {label(59,60,'12 kN',red)}{label(232,60,'17 kN',red)}{label(338,39,'5 kN',red)}
    {label(98,152,'x = 0')}{label(184,152,'1 m')}{label(270,152,'2 m')}{label(356,152,'3 m')}
  </>),
  b:drawing("Two faces of the same cut",
    "Separated pieces of a straight bar expose matching section faces. Only the given cut force on the left piece is shown.",162,<>
    {rect(25,62,134,47)}{rect(261,62,134,47)}
    {hatch(149,62,10,47)}{hatch(261,62,10,47)}
    {arrow(159,85.5,238,85.5)}{label(205,43,'cut force',red)}
    {label(91,139,'left piece')}{label(329,139,'right piece')}
  </>)
} satisfies PairDrawings
