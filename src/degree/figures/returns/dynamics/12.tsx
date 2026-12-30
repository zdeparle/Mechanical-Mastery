import {drawing,type PairDrawings,ink,motion,inside,path,circle,label,axis,arrow} from '../../Ink'

export default {
  b:drawing('Angular momentum and vertical',
    'Angular momentum H has magnitude 18 N·m·s and points 30° from the vertical through the fixed center. The direction of H turns about that vertical at 2 rad/s.',239,<>
      {axis(136,15,136,219)}
      {path('M136 113 A90 90 0 0 1 181 125.06',1.4)}
      {label(163,94,'30°',ink,'middle',18)}
      {label(118,37,'vertical',ink,'end',17)}
      {arrow(136,203,231,38.46,inside,false,2.6)}
      {circle(136,203,5,ink)}
      {label(136,228,'fixed center',ink,'middle',17)}
      {label(240,57,'H = 18 N·m·s',inside,'start',18)}
      {label(239,160,'turn about',ink,'start',17)}
      {label(239,182,'vertical',ink,'start',17)}
      {label(239,207,'2 rad/s',motion,'start',18)}
    </>)
} satisfies PairDrawings
