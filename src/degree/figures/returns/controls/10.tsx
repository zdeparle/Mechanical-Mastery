import {drawing,circle,coil,hatch,label,path,rect,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Physical carriage and actuator",
    "The 3 kg carriage is attached to a linear spring and a viscous damper of 7 N·s/m. The drive acts along the same rail.",207,<>
    {hatch(30,28,15,144)}
    {coil(45,68,191,6,11)}
    {label(118,42,'Spring')}
    {path('M45 129H95V115H148 M95 129V143H148 M128 116V142 M128 129H191',1.8)}
    {label(119,171,'7 N·s/m')}
    {rect(191,43,96,111,wash,ink,4)}{label(239,105,'3 kg')}
    {path('M287 95H325',3)}
    {rect(325,75,61,40)}
    {label(349,58,'Actuator')}
    {[211,267].map(x=><g key={x}>{circle(x,162,8)}{circle(x,162,2,ink)}</g>)}
    {path('M179 171H308',2)}
  </>)
} satisfies PairDrawings
