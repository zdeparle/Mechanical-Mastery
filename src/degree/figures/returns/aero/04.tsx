import {drawing,arrow,circle,label,ink,inside,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Velocity contributions at a point",
    "The uniform component (10, 0) m/s and disturbance (−4, 8) m/s are drawn to the same velocity scale with a common tail. Axes show the positive coordinate senses.",230,<>
    {arrow(33,172,388,172,ink,false,1.15)}{arrow(190,207,190,22,ink,false,1.15)}
    {label(402,177,'x')}{label(209,31,'y')}
    {arrow(190,172,340,172,red)}
    {arrow(190,172,130,52,inside)}
    {circle(190,172,4,ink)}
    {label(276,153,'Uniform',red)}{label(276,200,'(10, 0) m/s',red)}
    {label(88,31,'Disturbance',inside)}
    {label(74,106,'(−4, 8) m/s',inside)}
  </>)
} satisfies PairDrawings
