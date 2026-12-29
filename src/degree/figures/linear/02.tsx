import {drawing,label,path,circle,axis,arrow,paper,ink,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Four candidate columns',
    'A right-handed axonometric view. From the origin a points one unit along x, b one along y and d one along z. The fourth point, the tip of c, is at (1, 1, 0). Dashed segments indicate coordinates in the xy-plane.',302,<>
    {path('M94 204.2L190 261.8L318 218.6',1.15,gray,'none','5 4')}
    {arrow(222,161,94,204.2,inside)}{arrow(222,161,318,218.6,inside)}
    {arrow(222,161,190,261.8,inside,true)}
    {arrow(222,161,222,18.116,red)}
    {label(75,217,'a')}{label(334,234,'b')}{label(182,288,'c')}{label(246,30,'d',red)}
    {circle(222,161,3,ink,ink)}{label(241,152,'O',gray)}
  </>),
  'example-3':drawing('Forces from unit commands',
    'The horizontal arrow from O ends at (1, 0) N. The diagonal one ends at (1, 1) N. The target is the point (0, 3) N. Both axes share one force scale. No admissible set is shaded.',283,<>
    {axis(44,237,375,237)}{axis(110,17,110,260)}
    {arrow(110,237,172,237,inside)}{arrow(110,237,172,175,inside)}
    {circle(110,51,5,paper,red,2)}
    {label(131,54,'Target (0, 3)',red,'start')}
    {label(191,175,'(1, 1)',inside,'start')}{label(193,225,'(1, 0)',inside,'start')}
    {label(91,260,'O',gray)}{label(369,262,'x (N)',gray)}{label(68,32,'y (N)',gray)}
  </>)
} satisfies Figures
