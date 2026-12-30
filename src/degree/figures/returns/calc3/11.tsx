import {drawing,arrow,circle,label,path,ink,motion,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Straight path across a planar field",
    "The segment starts at (1, 0) m and ends at (2, 2) m. The small arrow marks the specified direction of traversal only.",219,<>
    {arrow(87,165,367,165,ink,true,1.3)}{arrow(87,165,87,19,ink,true,1.3)}
    {label(72,31,'y')}{label(379,171,'x')}
    {path('M148 165L209 43',2,motion)}
    {arrow(167,127,187,87,motion,true)}
    {circle(148,165,4,ink)}{circle(209,43,4,ink)}
    {label(148,196,'(1, 0) m')}{label(229,49,'(2, 2) m',ink,'start')}
  </>)
} satisfies PairDrawings
