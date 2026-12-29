import {drawing, ink, wash, red, gray, motion, path, rect, label, arrow, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Absolute and base displacement references",
    "A mass rests on a spring and damper connected to an oscillating support. Positive absolute displacement x and positive support displacement y are both measured upward. The support amplitude is 0.40 mm at the mount’s natural frequency. Damping ratio is 0.20.", 241, <>
    {rect(104,44,172,43,wash,ink,4)}{label(190,72,'Mass')}
    <g transform="translate(149 87) rotate(90)">{coil(0,0,99,6,11)}</g>
    <g transform="translate(234 87) rotate(90)">{path('M0 0H52.57 M52.57 -11v22 M42.57 -15h34v30h-34 M76.57 0H99',1.9)}</g>
    {rect(83,186,214,20,wash,ink)}
    {path('M276 65H373M297 196H373',1.2,gray,'none','5 4')}
    {arrow(330,66,330,16,motion)}{label(347,41,'x',motion)}
    {arrow(330,196,330,130,motion)}{label(347,148,'y',motion)}
    {label(70,137,'ζ = 0.20')}{label(48,184,'Base')}
    {label(353,222,'0.40 mm',motion)}
  </>),
  'example-3': drawing("A driven base and a direct actuator",
    "The base under a 4.00 kg table moves with 0.500 mm amplitude. The spring is 8000 N/m and the parallel damper is 200 N·s/m. A separate actuator can apply up to 4.50 N peak directly to the table. Up is the positive reference for both.", 243, <>
    {rect(107,74,191,42,wash,ink,4)}{label(202,101,'Table 4.00 kg')}
    {rect(82,202,240,20,wash,ink)}
    <g transform="translate(133 116) rotate(90)">{coil(0,0,86,5,9)}</g>
    <g transform="translate(259 116) rotate(90)">{path('M0 0H46.98 M46.98 -11v22 M36.98 -15h34v30h-34 M70.97999999999999 0H86',1.9)}</g>
    {arrow(202,74,202,14,red)}
    {label(220,39,'Up to 4.50 N',red,'start')}
    {arrow(202,202,202,141,motion)}
    {label(78,173,'8000 N/m')}{label(342,173,'200 N·s/m')}
    {label(202,217,'Base 0.500 mm',motion)}
  </>),
} satisfies Figures
