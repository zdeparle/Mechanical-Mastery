import {drawing,type PairDrawings,ink,paper,wash,red,gray,motion,path,circle,label,axis,arrow,hub} from '../../Ink'

export default {
  a:drawing('Rotor just before impact',
    'The rotor initially turns counterclockwise at 4 rad/s. An impulse of 8 N·s points right on a line 0.20 m above the fixed axle. No final spin is indicated.',227,<>
      {circle(169,123,87,wash,ink,1.8)}{circle(169,123,75,paper,gray)}
      {axis(49,123,281,123)}{axis(169,18,169,152)}{axis(169,180,169,218)}
      {hub(169,123,14)}
      {path('M139 92 A43 43 0 0 0 126 123 A43 43 0 0 0 139 154',2,motion,'none','6 4')}
      {path('M129 149 L139 154 L134 144 Z',1.5,motion,motion)}
      {label(182,172,'+4 rad/s',motion,'middle',17)}
      {path('M40 62 H231 M45 62 V123 M39 123 H73',1,gray)}
      {path('M42 71 L45 62 L48 71 Z M42 114 L45 123 L48 114 Z',1,ink,ink)}
      {label(49,98,'0.20 m',ink,'middle',17)}
      {circle(231,62,3,red,red)}
      {arrow(231,62,386,62)}
      {label(313,46,'8 N·s',red,'middle',19)}
    </>)
} satisfies PairDrawings
