import {drawing, ink, wash, red, gray, motion, path, rect, circle, label, arrow, span, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Displacement and velocity at the first step",
    "A 2 kg mass on an 8 N/m spring starts 0.50 m right of equilibrium. Its velocity at that instant is +0.20 m/s in the same positive direction. The guide has no damping or external drive.", 201, <>
    {hatch(27,36,19,100)}
    {path('M46 136H391',1.7)}
    {coil(46,105,263,7,12)}
    {rect(263,74,86,62,wash,ink)}
    {label(306,111,'2 kg')}
    {label(115,83,'8 N/m')}
    {path('M190 45V191',1.1,gray,'none','6 5')}
    {label(154,30,'Equilibrium',gray)}
    {span(190,306,177,141,'0.50 m')}
    {arrow(306,57,385,57,motion)}
    {label(338,38,'+0.20 m/s',motion)}
  </>),
  'problem-3': drawing("Two paths to the same final time",
    "One time step of size h reaches 2.000 mm. An independent pair of steps, each of size h/2 from the same initial state, reaches 2.045 mm at that same time. Both rows use time horizontally. The vertical separation distinguishes runs only.", 177, <>
    {path('M45 33V152 M265 33V152',1.15,gray,'none','5 4')}
    {arrow(45,56,265,56,ink,true,1.5)}
    {arrow(45,128,155,128,red,true,1.5)}{arrow(155,128,265,128,red,true,1.5)}
    {circle(45,56,3.6,ink,ink)}{circle(45,128,3.6,ink,ink)}{circle(155,128,3.6,red,red)}
    {label(155,37,'h')}
    {label(100,111,'h/2',red)}{label(210,111,'h/2',red)}
    {label(332,62,'2.000 mm')}{label(332,134,'2.045 mm',red)}
    {label(155,162,'Time',gray)}
  </>),
} satisfies Figures
