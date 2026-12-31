import {drawing,circle,hub,label,path,gray,green,ink,motion,paper,red,wash} from '../../Ink'

export default drawing("Drive and drag on the fan rotor",
  "The shaft is seen end on. The drive torque u acts in the positive sense of rotation. The opposing curved arrow shows the drag whose magnitude is D. Neither arrow indicates a torque value.",254,<>
    {circle(210,125,73,wash,ink,1.9)}
    {circle(210,125,66,paper,gray,1)}
    {[0,60,120,180,240,300].map(a=><g key={a} transform={'rotate('+a+' 210 125)'}>
      {path('M207 111 Q195 91 180 79 Q198 63 218 68 Q212 89 222 111 Z',1.5,ink,wash)}
    </g>)}
    {hub(210,125,20)}
    {path('M284 77 A88 88 0 0 0 136 77',2.4,red)}
    {path('M135 77 L138 64 L146 70 Z',1.5,red,red)}
    {path('M284 173 A88 88 0 0 1 136 173',2,green)}
    {path('M138 186 L135 173 L147 180',2,green)}
    {label(210,23,'positive rotation',motion,'middle',17)}
    {label(115,68,'drive u',red,'end',18)}
    {label(115,184,'drag D',green,'end',18)}
    {path('M266 113 L304 101 H319',1,gray)}
    {label(328,107,'fan',ink,'start',18)}
    {label(210,241,'J = 0.006 kg·m²',ink,'middle',17)}
  </>)
