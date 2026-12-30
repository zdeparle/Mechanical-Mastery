import {drawing,type PairDrawings,ink,paper,wash,gray,motion,path,rect,circle,label,axis,arrow,span,hatch,hub} from '../../Ink'

export default {
  a:drawing('Inward travel in a turning slot',
    'The radial slot points right from the fixed center. A curved arrow shows counterclockwise rotation. A straight arrow points inward along the slot for the relative motion.',175,<>
      {path('M85 73 H360 A24 24 0 0 1 360 121 H85 A24 24 0 0 1 85 73 Z',1.8,ink,wash)}
      {rect(131,87,238,20,paper,ink,10)}
      {axis(39,97,403,97)}{axis(85,54,85,141)}
      {hub(85,97,14)}
      {path('M125 57 A57 57 0 0 0 28 97',2,motion,'none','6 4')}
      {path('M24 86 L28 97 L33 87 Z',1.5,motion,motion)}
      {label(83,27,'CCW',motion,'middle',17)}
      {label(87,158,'fixed center')}
      {rect(287,88,36,18,wash,ink,4)}{circle(305,97,4)}
      {arrow(281,97,198,97,motion)}
      {label(256,58,'relative speed',motion,'middle',17)}
    </>),
  b:drawing('Collar on a radial guide',
    'The pivot is fixed. The collar is 0.25 m from the pivot and slides outward at 0.30 m/s along the guide. The guide has signed angular velocity +6 rad/s and angular acceleration −4 rad/s².',211,<>
      {hatch(47,145,70,9)}
      {path('M51 145 L69 107 Q82 91 95 107 L113 145 Z',1.6,ink,wash)}
      {rect(81,101,301,16,wash,ink,7)}{axis(38,109,399,109)}
      {hub(82,109,15)}
      {rect(242,88,44,42,paper,ink,4)}
      {path('M242 101 H286 M242 117 H286',1,gray,'none','4 3')}
      {axis(264,76,264,143)}
      {arrow(290,77,373,77,motion)}
      {label(330,61,'0.30 m/s',motion,'middle',18)}
      {label(35,35,'ω = +6 rad/s',ink,'start',18)}
      {label(35,65,'α = −4 rad/s²',ink,'start',18)}
      {span(82,264,195,161,'0.25 m')}
      {path('M264 141 V162 M82 154 V161',1,gray)}
    </>)
} satisfies PairDrawings
