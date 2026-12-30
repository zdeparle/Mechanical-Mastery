import {drawing,arrow,circle,label,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Final controller display",
    "Only the reported endpoint at (−7, 2) mm appears in the display frame. The horizontal and vertical axes intersect at zero.",174,<>
    {arrow(42,109,384,109,ink,true,1.4)}{arrow(297,148,297,13,ink,true,1.4)}
    {label(400,114,'x')}{label(314,30,'y')}{label(300,166,'vertical axis')}
    {circle(87,49,5,red,red)}{label(102,55,'(−7, 2) mm',red,'start')}
  </>)
} satisfies PairDrawings
