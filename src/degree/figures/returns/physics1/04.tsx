import {drawing,circle,hub,label,path,rect,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Cart at the bottom of a dip",
    "In this side view the reading is taken at the lowest point of a circular track of radius 4.5 m, once at rest and once during the pass.",219,<>
    {path('M94.019 66A128 128 0 0 0 325.981 66',3)}
    {path('M210 12L300.51 102.51',1.2,gray)}{circle(210,12,3,ink)}
    {label(292,51,'4.5 m',ink,'start')}
    {rect(182,108,56,17,wash,ink,4)}{hub(194,131,7)}{hub(226,131,7)}
    {label(126,194,'rest 80 N')}{label(288,194,'pass 144 N')}
  </>),
  b:drawing("Approach to the top of a hump",
    "The bead approaches the summit on the outside of a convex circular arc. Only the approach is pictured.",185,<>
    {path('M47.667 164A169 169 0 0 1 372.333 164',3)}
    {circle(102,67,11,wash)}{label(71,55,'bead')}
    {path('M210 44V28',1,gray)}{label(210,21,'summit')}{label(344,53,'outside')}
  </>)
} satisfies PairDrawings
