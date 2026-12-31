import {drawing,ink,paper,motion,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('One command, two approaches',
  'Two reference scales mark the same settled valve position. Positive travel opens the valve. The opening approach runs right toward the mark and the closing approach runs left toward it.',201,<>
    {arrow(211,29,364,29,ink,true,1.6)}
    {label(197,35,'+ position',ink,'end',17)}
    {label(83,89,'opening',ink,'middle',17)}
    {label(83,160,'closing',ink,'middle',17)}
    {[84,155].map(y=><g key={y}>
      {path('M145 '+y+' H394',1.7)}
      {[160,262,379].map(x=><g key={x}>{path('M'+x+' '+(y-10)+'v20',1.2)}</g>)}
      {circle(262,y,6,paper,inside,1.9)}
    </g>)}
    {arrow(171,84,249,84,motion)}
    {arrow(368,155,275,155,motion)}
    {label(262,188,'same position',inside,'middle',16)}
  </>)
