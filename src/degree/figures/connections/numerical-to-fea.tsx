import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,type PairDrawings} from '../Ink'

export default {
  a:drawing("Magnetic strip calibration",
    "The three signed axial force readings per unit length sit at the left node, the middle station and the right node. Both the x axis and the positive q direction run toward R.",190,<>
    {arrow(38,30,112,30,gray,true,1.5)}
    {label(125,35,'+x, +q',ink,'start')}
    {label(391,35,'q in N/m',ink,'end')}
    {rect(60,85,300,25)}
    {path('M60 71V121 M210 71V121 M360 71V121',1.25,gray)}
    {circle(60,97.5,5,paper,inside,2)}{circle(210,97.5,4,paper,inside,2)}{circle(360,97.5,5,paper,inside,2)}
    {label(40,103,'L')}{label(380,103,'R')}
    {label(60,65,'−60',inside)}{label(210,65,'+140',inside)}{label(360,65,'−20',inside)}
    {label(60,142,'0')}{label(210,142,'0.40')}{label(360,142,'0.80')}
    {label(210,172,'x in m')}
  </>)
} satisfies PairDrawings
