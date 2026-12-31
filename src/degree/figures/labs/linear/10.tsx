import {drawing,ink,wash,red,path,circle,label} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("A tool’s next state",
  "The two circles stand for ready and service. Each has a return loop. One curved arrow runs from ready to service and another from service to ready. The matrix labels use destination row and source column.",224,<>
    {label(210,26,'one cycle',ink,'middle',18)}
    {circle(104,115,42,wash,ink,1.8)}
    {circle(316,115,42,wash,ink,1.8)}
    {label(104,122,'R',ink,'middle',23)}
    {label(316,122,'S',ink,'middle',23)}
    {path('M139 91 Q210 25 281 91',2,red)}
    {tip(281,91,42.9)}
    {path('M281 139 Q210 205 139 139',2,red)}
    {tip(139,139,-137.1)}
    {label(210,86,'A₂₁',red,'middle',20)}
    {label(210,151,'A₁₂',red,'middle',20)}
    {path('M72 87 C5 29 2 197 72 143',1.75)}
    {tip(72,143,-37.7,ink)}
    {path('M348 87 C415 29 418 197 348 143',1.75)}
    {tip(348,143,-142.3,ink)}
    {label(42,53,'A₁₁',ink,'middle',20)}
    {label(378,53,'A₂₂',ink,'middle',20)}
    {label(104,193,'ready',ink,'middle',18)}
    {label(316,193,'service',ink,'middle',18)}
  </>)
