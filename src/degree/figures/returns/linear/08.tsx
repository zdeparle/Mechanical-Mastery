import {drawing,arrow,circle,label,path,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Fixture reading off a reference plane",
    "A small patch of the reference plane is shown in an oblique view. The marked point is the measured tip at (4, −2, 8) mm.",256,<>
    {path('M112 149L72 61L216 141L256 229Z',1.8,ink,wash)}
    {label(177,36,'2x − y + 2z = 8')}{path('M151 46L138 95',1.1,gray)}
    {circle(276,93,5,red,red)}{label(341,79,'(4, −2, 8) mm',red)}
    {arrow(112,229,185,229,ink,true,1.3)}{arrow(112,229,72,181,ink,true,1.3)}{arrow(112,229,112,158,ink,true,1.3)}
    {label(198,236,'x')}{label(55,181,'y')}{label(96,160,'z')}
  </>)
} satisfies PairDrawings
