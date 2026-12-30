import {drawing,arrow,circle,hatch,label,rect,span,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Axial line load and end force",
    "A single 0.50 m element is fixed at its left end. Arrows along the bar denote a uniform axial load of 600 N/m toward the right. The separate 100 N force acts at the free end.",198,<>
    {hatch(42,56,20,94)}
    {rect(62,86,239,36,wash,ink)}
    {[73,118,163,208,253].map(x=><g key={x}>{arrow(x,104,x+31,104,red,false,1.7)}</g>)}
    {circle(62,104,4,ink)}{circle(301,104,4,ink)}
    {arrow(306,104,395,104)}
    {label(181,63,'600 N/m',red)}{label(355,89,'100 N',red)}
    {label(51,40,'Fixed')}{span(62,301,174,133,'0.50 m')}
  </>)
} satisfies PairDrawings
