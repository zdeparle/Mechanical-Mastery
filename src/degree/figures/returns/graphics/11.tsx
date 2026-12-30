import {drawing,arrow,axis,circle,label,path,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pad at the ends of its travel",
    "The arm is shown only at its two end settings. A separate perpendicular from the pivot locates the straight wall. Angles are taken from positive x.",264,<>
    {path('M139 53V221',6,ink)}{path('M139 53V221',3,wash)}
    {circle(139,53,8,wash)}{circle(139,221,8,wash)}{circle(139,137,5)}
    {arrow(151,137,313,137,ink,true,1.4)}{label(332,141,'+x')}
    {path('M139 137L230.799 84',1.3,red,'none','6 4')}
    {path('M189.799 12.986L324.799 246.813',3)}
    {path('M222.139 89L227.139 97.66L235.799 92.66',1,gray)}
    {label(60,58,'+90°',ink,'end')}{label(60,227,'−90°',ink,'end')}
    {label(166,25,'R4 mm',ink,'end')}{path('M145 33L144 45',1,gray)}
    {path('M72 63V137 M65 53H123 M65 137H123 M72 53V63',1,gray)}
    {label(64,102,'42 mm',ink,'end')}
    {label(128,159,'pivot',ink,'end')}{label(283,56,'53 mm',red)}{path('M230.799 84L244 63H253',1,red)}
    {label(205,125,'+30°',red)}{path('M180 113.329A47.34 47.34 0 0 1 186.34 137',1,red)}
    {label(351,217,'wall')}
  </>),
  b:drawing("Pin at the ends of its stroke",
    "The pin moves along a straight stroke. Both end circles are clear of the fixed boss. The illustrative plan omits the intermediate positions.",189,<>
    {axis(35,130,389,130)}
    {circle(71,130,35,wash)}{circle(347,130,35,wash)}
    {circle(71,130,3,ink)}{circle(347,130,3,ink)}
    {circle(253,55,40,paper,red,2)}{circle(253,55,3,red)}
    {label(196,50,'fixed boss',red,'end')}{label(71,78,'pin')}{label(347,78,'pin')}{label(205,157,'stroke')}
  </>)
} satisfies PairDrawings
