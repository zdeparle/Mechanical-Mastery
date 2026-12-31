import {drawing,arrow,circle,label,path,gray,ink,inside,motion,paper} from '../../Ink'

export default drawing("Two directions at the tool tip",
  "The axes are the two logged component directions at a single tip. The easy unit direction e goes left and up. The requested unit direction n goes right and up at a right angle to e. The arrows show basis directions, not measured velocities.",232,<>
    {arrow(42,178,389,178,gray,true,1.4)}
    {arrow(206,205,206,20,gray,true,1.4)}
    {path('M194 162 l16 -12 l12 16',1.2)}
    {arrow(206,178,110,50,inside,true,2.3)}
    {arrow(206,178,334,82,motion,true,2.3)}
    {circle(206,178,5,paper,ink,1.8)}
    {label(103,32,'e = (−0.6, 0.8)',inside,'middle',17)}
    {label(319,62,'n = (0.8, 0.6)',motion,'middle',17)}
    {label(397,202,'x')}
    {label(226,32,'y')}
    {label(178,209,'tip',ink,'middle',17)}
  </>)
