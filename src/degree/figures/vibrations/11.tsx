import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("An undamped absorber on a machine",
    "A 2 kg absorber connects only to the primary machine through an unknown spring. The applied harmonic force acts on the primary with an 18 N peak at 30 rad/s. The drawing leaves the primary support unspecified.", 175, <>
    {rect(120,52,93,78,wash,ink,4)}{label(166,96,'Machine')}
    {rect(323,65,72,52,paper,ink,4)}{label(359,97,'2 kg')}
    {coil(213,91,323,6,10)}
    {label(268,63,'k')}
    {arrow(19,91,120,91,red)}{label(64,75,'18 N',red)}
    {label(69,116,'30 rad/s',red)}
    {label(208,157,'Attachment only',gray)}
  </>),
  'example-3': drawing("A cable force on the auxiliary mass",
    "A 5.00 kg machine has a 2500 N/m support. A 400 N/m spring connects it to the 1.00 kg auxiliary mass. At 20 rad/s the two in-phase forces have peaks of 4.00 N and 0.200 N respectively. Arrow lengths are schematic.", 199, <>
    {hatch(16,74,12,88)}
    {coil(28,112,109,5,9)}{coil(202,112,274,4,9)}
    {rect(109,78,93,66,wash,ink,4)}{label(155.5,117,'5.00 kg')}
    {circle(123,150,6)}{circle(188,150,6)}{rect(274,78,86,66,wash,ink,4)}{label(317,117,'1.00 kg')}
    {circle(288,150,6)}{circle(346,150,6)}
    {path('M28 156H396',1.7)}
    {label(68,93,'2500',ink)}{label(238,93,'400')}
    {path('M155 78V48M317 78V48',1.3,gray)}
    {arrow(155,48,227,48,red)}{arrow(317,48,380,48,red)}
    {label(189,28,'4.00 N',red)}{label(346,28,'0.200 N',red)}
    {label(148,184,'Springs in N/m')}{label(338,184,'NTS',gray)}
  </>),
  'assignment': drawing("Damping between the moving masses",
    "The 10 kg machine is connected to ground by a 1000 N/m spring. Its 1 kg attachment is linked through 100 N/m. A second configuration adds a 2 N·s/m damper in parallel with the attachment spring. The sinusoidal drive acts on the machine.", 207, <>
    {hatch(17,66,12,99)}
    {coil(29,109,117,5,10)}{coil(190,90,320,6,10)}
    {path('M190 142H255.9 M255.9 131v22 M245.9 127h34v30h-34 M279.9 142H320',1.9,red)}
    {rect(117,61,73,105,wash,ink,4)}{label(153.5,119.5,'10 kg')}
    {circle(131,172,6)}{circle(176,172,6)}{rect(320,61,66,105,wash,ink,4)}{label(353,119.5,'1 kg')}
    {circle(334,172,6)}{circle(372,172,6)}
    {path('M95 178H401',1.8)}
    {label(69,85,'1000 N/m')}{label(255,66,'100 N/m')}
    {path('M153 61V31',1.2,gray)}
    {arrow(153,31,224,31,red)}{label(242,37,'2 N peak',red,'start')}
    {label(255,119,'2 N·s/m',red)}{label(255,199,'Optional damper',red)}
  </>),
} satisfies Figures
