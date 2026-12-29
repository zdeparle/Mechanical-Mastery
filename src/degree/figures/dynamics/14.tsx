import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, support, hub, coil, type Figures} from '../Ink'

export default {
  'example-2': drawing("Yoke at a quarter turn",
    "A 0.080 m crank points straight up at 90°. The pin sits in a vertical slot of a 4 kg yoke constrained to translate horizontally. The yoke drives a 15 N·s/m viscous damper. Angular speed and angular acceleration are positive. Schematic proportions.", 308, <>
    {path('M17 282H342 M17 291H342',1.5)}
    {rect(84,242,150,40,wash,ink,4)}{label(159,268,'4 kg')}
    {rect(136,20,46,222,wash,ink,5)}
    {rect(149,31,20,208,paper,ink,10)}
    {path('M159 135V51',16)}{path('M159 135V51',12,paper)}
    {circle(159,51,8,paper,red,2)}{hub(159,135,14)}
    {axis(76,135,262,135)}{path('M173 121H182V135',1,gray)}
    {label(219,122,'90°',gray)}
    {path('M145 51H67V135H126 M64 60L67 51L70 60 M64 126L67 135L70 126',1,gray)}{label(65,98,'0.080 m',gray,'middle',15)}
    {hatch(386,148,12,73)}
    {path('M182 192H301 M301 179V205 M275 174H344V210H275 M344 192H386',1.9)}
    {label(366,268,'NTS',gray)}{label(310,160,'15 N·s/m')}
    {label(297,53,'ω = 5 rad/s',motion)}
    {label(297,80,'α = 10 rad/s²',motion)}
    {path('M220 98A76 76 0 0 0 191 72',2,motion,'none','6 4')}
    {path('M203 72L191 72L199 82Z',1,motion,motion)}
  </>),
  'problem-2': drawing("A crank pin loading the slot",
    "At 30° above the positive horizontal axis a balanced crank of radius 0.060 m drives a yoke. The 40 N arrow is the force of the pin on the yoke. The shaft couple is unspecified.", 276, <>
    {path('M25 238H361 M25 247H361',1.6)}
    {rect(121,206,137,32,wash,ink,4)}
    {rect(164,14,51,192,wash,ink,4)}
    {rect(179.5,22,20,176,paper,ink,9)}
    {path('M120 110L189.28 70',17)}{path('M120 110L189.28 70',13,paper)}
    {support(120,110)}{circle(120,110,6)}{circle(189.28,70,8,paper,red,2)}
    {axis(56,110,346,110)}
    {path('M151 110A31 31 0 0 0 146.85 94.5',1.3,gray)}{path('M150 103L155 137H131',1,gray)}{label(128,156,'30°')}
    {path('M154 84L106 48H27',1,gray)}{label(74,37,'0.060 m',gray)}
    {label(95,101,'O')}{arrow(201,70,353,70)}{label(290,51,'40 N',red)}
    {label(279,96,'On yoke',red)}{label(190,228,'Yoke')}
    {label(366,115,'+x',gray)}
  </>),
  'assignment': drawing("Parallel spring and damper on a yoke",
    "A crank turns counterclockwise about O and drives a 3 kg yoke through a vertical slot. A spring of 600 N/m and a damper of 20 N·s/m share the yoke travel. The dashed vertical through O marks the spring’s neutral travel reference. Schematic proportions.", 320, <>
    {path('M14 274H378 M14 283H378',1.5)}
    {axis(120,24,120,309)}{rect(119,233,130,41,wash,ink,3)}{label(184,260,'3 kg')}
    {rect(162,23,44,210,wash,ink,5)}{rect(174,32,20,192,paper,ink,9)}
    {path('M120 128L184 80',16)}{path('M120 128L184 80',12,paper)}
    {circle(184,80,8,paper,red,2)}{hub(120,128,13)}
    {axis(47,128,226,128)}{label(97,122,'O')}
    {path('M147 128A27 27 0 0 0 141.6 111.8',1.3,gray)}{path('M145 120L153 158H135',1,gray)}{label(126,165,'θ')}
    {path('M150 105L88 65H30',1,gray)}{label(62,55,'0.10 m',gray)}
    {path('M206 149H240V64H275 M240 119H303 M303 104V134 M282 101H336V137H282 M336 119H391',1.9)}
    {coil(275,64,391,6,10)}{hatch(391,30,13,135)}
    {label(46,249,'NTS',gray)}{label(321,34,'600 N/m')}{label(319,160,'20 N·s/m')}
    {span(120,184,308,286,'x')}{label(278,309,'Travel',gray)}
    {arrow(322,303,386,303,gray,true,1.5)}
  </>),
} satisfies Figures
