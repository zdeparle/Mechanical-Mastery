import {drawing,hatch,label,path,rect,span,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("Upstream view of the housing and support",
  "Looking downstream, a square housing of side L stands on its support above the balance. The companion view shows the same support alone for the tare run. Both views refer to one test size.",240,<>
    {[117,303].map(x=><g key={x} transform={'translate('+x+' 0)'}>
      {rect(-62,176,124,25,paper,ink,3)}
      {hatch(-70,201,140,11,10)}
      {rect(-8,130,16,46,wash,gray)}
      {path('M-17 130 H17 V136 H-17 Z',1.5,ink,paper)}
      {label(0,194,'balance',ink)}
    </g>)}
    {rect(68,32,98,98,wash,ink)}
    {path('M75 39 H159 V123 H75 Z',1,gray)}
    {label(117,86,'housing',ink,'middle',17)}
    <g transform="translate(0 162) rotate(-90)">
      {span(32,130,45,65,'L')}
    </g>
    {label(303,85,'tare',inside,'middle',18)}
    {label(210,158,'support',ink,'middle',17)}
    {path('M125 153 H163 M257 153 H295',1.2,gray)}
    {label(210,232,'view downstream',gray)}
  </>)
