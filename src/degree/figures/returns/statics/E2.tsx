import {drawing,arrow,circle,hub,label,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Applied force and reference pin",
    "The pin marks the origin of a rightward x, upward y frame. The force at (120, 50) mm points down and left.",218,<>
    {arrow(69,141,389,141,ink,true,1.4)}{arrow(69,141,69,15,ink,true,1.4)}
    {label(393,164,'x')}{label(48,27,'y')}{hub(69,141,12)}{label(69,176,'pin')}
    {circle(309,41,4,ink)}{label(309,25,'(120, 50) mm')}
    {arrow(309,41,246,125)}{label(255,83,'(−30, −40) N',red,'end')}
  </>)
} satisfies PairDrawings
