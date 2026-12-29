import {drawing, ink, paper, wash, gray, green, motion, path, rect, circle, label, arrow, span, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Release from a displaced position",
    "A 2 kg mass is connected to the fixed wall through a 200 N/m spring and a parallel 24 N·s/m damper. The reference displacement is positive to the right. At release x = 8 mm and speed is zero.", 213, <>
    {hatch(26,54,13,111)}
    {coil(39,81,228,7,10)}
    {path('M39 136H130.26999999999998 M130.26999999999998 125v22 M120.27 121h34v30h-34 M154.26999999999998 136H228',1.9)}
    {rect(228,56,91,102,wash,ink,4)}{label(273.5,113,'2 kg')}
    {circle(242,164,6)}{circle(305,164,6)}
    {path('M179 170H373',1.8)}
    {path('M200 18V167',1,gray,'none','6 4')}
    {span(200,228,42,55,'8 mm')}
    {label(114,59,'200 N/m')}{label(118,117,'24 N·s/m')}
    {arrow(320,42,379,42,motion)}{label(398,48,'x',motion)}
    {label(269,197,'Release at rest')}{label(391,197,'NTS',gray)}
  </>),
  'example-3': drawing("A plunger released above its target",
    "The release position is 10.0 mm above the target. Positive motion is upward, away from the target. The acceptance band is ±0.080 mm at the one-second check. Its width is enlarged.", 201, <>
    {rect(114,153,254,16,wash,wash)}
    {path('M114 161H370',1.5,ink,'none','7 4')}
    {path('M121 153H368M121 169H368',1.4,green)}
    {rect(163,17,16,32,paper,ink)}
    {rect(136,49,70,21,wash,ink,2)}
    {path('M134 27V140 M208 27V140',1.8)}
    {arrow(245,99,245,31,motion)}{label(264,58,'Positive',motion,'start')}
    {label(265,84,'velocity',motion,'start')}
    {path('M132 70H99M132 161H99M104 70V161',1,gray)}
    {path('M104 70l-3 9h6ZM104 161l-3 -9h6Z',1,gray,gray)}
    {label(95,120.5,'10.0 mm',ink,'end',15)}
    {label(305,141,'±0.080 mm',green)}{label(184,192,'Target',gray)}{label(368,192,'NTS',gray)}
  </>),
} satisfies Figures
