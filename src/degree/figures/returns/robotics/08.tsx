import {drawing,arrow,circle,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Wrench applied to the part",
    "At the tool point the robot applies a force with components (+15, −20) N in the base axes and a counterclockwise couple of +1.2 N·m. The figure shows the action on the part, with no joint motion drawn.",218,<>
    {rect(117,48,130,124,wash,ink,12)}
    {circle(182,110,5,ink)}
    {path('M188 110H253',1,gray)}
    {label(263,116,'Tool point',ink,'start')}
    {arrow(185,114,242,190,red)}
    {label(255,191,'(+15, −20) N',red,'start')}
    {path('M224 91A46 46 0 1 0 149 142',2,red)}
    {path('M157 150L144 145L150 137Z',1,red,red)}
    {label(183,29,'+1.2 N·m',red)}
    {arrow(32,175,89,175,ink,false,1.4)}{arrow(32,175,32,117,ink,false,1.4)}
    {label(102,181,'x')}{label(18,124,'y')}
  </>)
} satisfies PairDrawings
