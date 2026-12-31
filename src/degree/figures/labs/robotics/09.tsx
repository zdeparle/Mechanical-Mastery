import {drawing,ink,gray,paper,wash,red,path,circle,label,hub} from '../../Ink'
import {section,tip} from '../../LabLines'

export default drawing("Torque channels at one arm pose",
  "An articulated arm is drawn in a single plane. Torque channel 1 senses the base joint. Channel 2 senses the elbow. The paired arrows show that the test acceleration at each joint can have either sign.",255,<>
    {section([[21,205],[140,205],[140,220],[21,220]],6)}
    {path('M39 205 L61 159 L96 159 L119 205 Z',1.6,ink,wash)}
    <g transform="translate(79 162) rotate(-37)">
      {path('M0 -22 H153 Q177 -22 177 0 T153 22 H0 Q-22 22 -22 0 T0 -22 Z',1.75,ink,paper)}
      {path('M30 -12 H124 Q136 -12 136 0 T124 12 H30 Q18 12 18 0 T30 -12 Z',1.1,gray,wash)}
      {path('M34 5 H123 M37 8 H120',.75,gray)}
    </g>
    <g transform="translate(201.2 69.92) rotate(34)">
      {path('M0 -17 H175 Q192 -17 192 0 T175 17 H0 Q-17 17 -17 0 T0 -17 Z',1.8,ink,paper)}
      {path('M27 -9 H146 Q157 -9 157 0 T146 9 H27 Q16 9 16 0 T27 -9 Z',1.1,gray,wash)}
      {path('M30 4 H145',.75,gray)}
      {circle(175,0,9,wash)}
      {circle(175,0,4)}
    </g>
    {hub(79,162,20)}{hub(201.2,69.92,20)}
    {path('M30 177 A51 51 0 0 1 92 113',1.85,red)}
    {tip(30,177,73)}{tip(92,113,14)}
    {path('M153 60 A49 49 0 0 1 249 60',1.85,red)}
    {tip(153,60,101)}{tip(249,60,79)}
    {label(205,192,'channel 1',ink,'middle',17)}
    {label(336,77,'channel 2',ink,'middle',17)}
    {path('M281 71 H221',1.05,gray)}
    {path('M150 186 H125 L99 166',1.05,gray)}
    {label(78,55,'arm',ink,'middle',16)}
    {path('M100 50 H123 L146 84',1.05,gray)}
    {label(267,234,'± acceleration',red,'middle',17)}
  </>)
