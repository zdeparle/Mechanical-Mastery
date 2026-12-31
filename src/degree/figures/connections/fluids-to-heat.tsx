import {drawing,ink,paper,wash,red,gray,green,inside,path,rect,circle,label,arrow,type PairDrawings} from '../Ink'

export default {
  a:drawing('Gas flow along each panel',
    'Each exposed face is seen from above, with its leading edge on the left. Gas travels at 8.00 m/s over the full 0.400 m length and 10.0 m/s over the model. Every model length is scaled by 0.600.',231,<>
      {rect(20,76,180,90,wash,ink)}
      {rect(264,94,108,54,wash,ink)}
      {path('M20 76 V166 M264 94 V148',3,inside)}
      {path('M29 85 H191 V157 H29 Z M269.4 99.4 H366.6 V142.6 H269.4 Z',1,gray)}
      {label(110,129,'Full scale')}
      {label(318,128,'Model')}

      {arrow(20,56,116,56,green)}
      {arrow(264,74,384,74,green)}
      {label(68,42,'8.00 m/s',green)}
      {label(324,60,'10.0 m/s',green)}
      {path('M20 171 V216 M200 171 V216 M20 210 H200',1,gray)}
      {path('M28 207 L20 210 L28 213 Z M192 207 L200 210 L192 213 Z',1,gray,gray)}
      {label(110,201,'0.400 m')}
      {label(317,185,'Length scale')}
      {label(317,207,'0.600',inside)}
    </>),
  b:drawing('Two exposed panel faces',
    'The full face is 20 K above the gas and loses 80.0 W by convection, out of the face. The similar model face is 25 K above its own gas. Model lengths have scale factor 0.600.',213,<>
      {rect(20,76,180,90,wash,ink)}
      {rect(264,94,108,54,wash,ink)}
      {path('M20 76 V166 M264 94 V148',3,inside)}
      {path('M29 85 H191 V157 H29 Z M269.4 99.4 H366.6 V142.6 H269.4 Z',1,gray)}
      {label(110,129,'Full scale')}
      {label(318,128,'Model')}

      {circle(110,97,8,paper,red)}
      {circle(110,97,2.5,red,red)}
      {path('M110 85 V34 H127',1.4,red)}
      {label(135,40,'80.0 W',red,'start')}
      {label(315,46,'Scale 0.600',inside)}
      {label(110,195,'20 K above gas',red)}
      {label(318,195,'25 K above gas',red)}
    </>),
} satisfies PairDrawings
