import {drawing,arrow,circle,hub,label,path,gray,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("The final approach to a stop",
    "A radial arm turns counterclockwise at 0.800 rad/s with 0.250 rad left before the prescribed stop. The cable adds +0.600 N·m in the same sense. The actuator torque can have either sign.",244,<>
    {path('M87 153L341 88.14',1.3,gray,'none','6 4')}
    {path('M87 153H349',12)}{path('M87 153H349',8,wash)}
    {circle(349,153,6)}{circle(340.85,88.18,5,paper,gray)}
    {hub(87,153,15)}
    {path('M310 153A223 223 0 0 0 303.07 97.83',1.45,inside)}
    {label(254,137,'0.250 rad',inside)}
    {label(345,75,'Stop',gray)}
    {path('M387 153A300 300 0 0 0 377.67 78.78',1.9,motion,'none','5 4')}
    {arrow(380.2,89.25,377.67,78.78,motion)}
    {label(305,37,'+0.800 rad/s',motion)}
    {path('M128 138A43.7 43.7 0 1 0 47 171',1.9,red)}
    {arrow(44,160,47,171)}
    {label(108,82,'Cable +0.600 N·m',red)}
    {label(211,221,'Actuator range ±1.40 N·m',gray)}
  </>),
} satisfies Figures
