import {drawing,arrow,circle,label,ink,motion,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Simultaneous motion readings",
    "A marker has velocity (4, −3) m/s and acceleration (5, 0) m/s² at the same instant. The arrows use separate scales. No trajectory is assumed.",189,<>
    {arrow(112,53,347,53,red)}{arrow(112,53,264,167,motion,true)}
    {circle(112,53,4,ink)}{label(97,43,'marker',ink,'end')}
    {label(260,34,'(5, 0) m/s²',red)}{label(258,128,'(4, −3) m/s',motion,'start')}
  </>)
} satisfies PairDrawings
