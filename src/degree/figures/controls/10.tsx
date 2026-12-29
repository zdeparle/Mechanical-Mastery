import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,type Figures} from '../Ink'

export default {
  'example-2':drawing("Two state gains and a command gain",
    "The reference passes through N. Position and velocity return through separate gains kₓ and kᵥ and subtract from Nr. The resulting force acts on a 1 kg mass with damping 1 N·s/m and stiffness 2 N/m.",222,<>
    <g transform="translate(0 9)">
    {label(18,54,'r',inside)}
    {arrow(10,68,51,68,ink,true,1.5)}
    {rect(51,50,42,36)}{label(72,73,'N')}
    {arrow(93,68,146,68,ink,true,1.5)}
    {circle(159,68,13)}{label(136,55,'+')}
    {label(180,50,'−')}{label(177,97,'−')}
    {arrow(172,68,234,68,ink,true,1.5)}
    {label(204,57,'u',red)}
    {rect(234,36,90,66)}
    {label(279,64,'1 kg')}{label(279,86,'Stage')}
    {arrow(324,50,407,50,ink,true,1.5)}{label(393,36,'x',inside)}
    {arrow(324,88,407,88,ink,true,1.5)}{label(393,77,'v',inside)}
    {circle(351,50,2.5,ink,ink)}{circle(369,88,2.5,ink,ink)}
    {path('M351 50V14H308 M252 14H159V33')}
    {arrow(314,14,290,14,ink,true,1.5)}
    {rect(252,3,38,23,paper)}{label(271,20,'kₓ')}
    {arrow(159,32,159,54,ink,true,1.5)}
    {path('M369 88V145H309 M252 145H159V121')}
    {arrow(310,145,290,145,ink,true,1.5)}
    {rect(252,130,38,30)}{label(271,150,'kᵥ')}
    {arrow(159,122,159,82,ink,true,1.5)}
    {label(210,198,'c = 1 N·s/m · k = 2 N/m',gray)}
    </g>
  </>),
  'assignment':drawing("Force limit ahead of the disturbance",
    "A negative state feedback term subtracts from the scaled reference Nr. The actuator clips before the opposing 0.60 N load enters. Cart position and velocity feed back through both state gains.",216,<>
    {label(26,67,'Nr',inside)}
    {arrow(12,81,58,81,ink,true,1.5)}
    {circle(71,81,13)}{label(49,67,'+')}{label(89,110,'−')}
    {arrow(84,81,134,81,ink,true,1.5)}
    {rect(134,58,61,46)}{label(164,86,'±2 N')}
    {arrow(195,81,241,81,ink,true,1.5)}{label(219,67,'u',red)}
    {circle(254,81,13)}{label(254,86,'+')}
    {arrow(254,35,254,67)}{label(254,24,'Later −0.60 N',red)}
    {arrow(267,81,296,81,ink,true,1.5)}
    {rect(296,59,57,44)}{label(324,86,'Cart')}
    {arrow(353,81,409,81,ink,true,1.5)}
    {label(381,66,'x, v',inside)}
    {circle(379,81,2.6,ink,ink)}
    {path('M379 81V158H323 M150 158H71V133')}
    {arrow(324,158,292,158,ink,true,1.5)}{arrow(71,134,71,95,ink,true,1.5)}
    {rect(150,135,142,46)}{label(221,163,'kₓ x + kᵥ v')}
    {label(210,207,'Measured state feedback',gray,'middle',14)}
  </>),
} satisfies Figures
