import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("Eccentric point on a translating rotor",
    "An end view shows a 12 g point at radius 25 mm from the shaft axis. The point is drawn at one arbitrary angular position. The total translating mass is 6 kg.", 221, <>
    {circle(153,109,88,wash)}{circle(153,109,75,paper,gray,1)}
    {axis(49,109,260,109)}{axis(153,12,153,206)}
    {hub(153,109,16)}
    {path('M153 109L205 70',2,ink)}
    {circle(205,70,6,red,red)}
    {path('M211 70H275M180 89L259 134H296',1,gray)}
    {label(289,75,'12 g',red,'start')}{label(301,140,'25 mm',ink,'start')}
    {label(297,185,'Total 6 kg')}{label(376,208,'NTS',gray)}
  </>),
  'example-2': drawing("Opposed offsets in separate planes",
    "Side view at one instant. The two 20 g·mm unbalances have opposite angular positions and are in rotor planes separated by 0.30 m. Both rotate with the same rigid shaft at 500 rad/s.", 205, <>
    {rect(36,88,348,16,wash,ink)}
    {[94,326].map(x=><g key={x}>{rect(x-9,42,18,108,paper,ink,3)}</g>)}
    {axis(23,96,397,96)}
    {circle(94,52,5,red,red)}{circle(326,140,5,red,red)}
    {label(94,29,'20 g·mm',red)}{label(271,170,'20 g·mm',red)}
    {label(210,70,'500 rad/s',motion)}
    {span(94,326,192,155,'0.30 m')}
  </>),
  'example-3': drawing("Two sites for a balance correction",
    "The rightward ray is at zero phase. Viewed counterclockwise the second available position is at +60°. Both mounting radii are 30.0 mm. The required 60.0 g·mm correction points at +20° from the mark. The arrow indicates direction only.", 233, <>
    {circle(155,124,96,wash,ink)}
    {circle(155,124,82,paper,gray,1)}
    {path('M155 124H237 M155 124L196 52.986',1.6)}
    {circle(237,124,5.5,paper,ink,2)}{circle(196,52.986,5.5,paper,ink,2)}
    {arrow(155,124,302.53,70.30,red)}
    {path('M210 124A55 55 0 0 0 206.68 105.19',1.45,red)}
    {circle(155,124,5,paper,ink,1.9)}
    {label(276,130,'0°')}{label(242,40,'+60°')}
    {label(333,66,'+20°',red)}
    {label(342,97,'60.0 g·mm',red)}
    {path('M178 85L90 44H40',1.1,gray)}
    {label(84,30,'R 30.0 mm')}
    {label(330,190,'Direction only',gray)}
  </>),
  'assignment': drawing("A common phase reference",
    "The horizontal and vertical axes show real and imaginary displacement in micrometers at one speed. The original vector ends at (30, 40). With the trial mass at 0° the reading ends at (40, 20). Positive phase is counterclockwise.", 241, <>
    {arrow(74,183,393,183,gray,true,1.5)}{arrow(74,183,74,14,gray,true,1.5)}
    {path('M74 43H179V183 M74 113H214V183',1,gray,'none','4 4')}
    {arrow(74,183,179,43,ink)}{arrow(74,183,214,113,red)}
    {label(195,48,'Original',ink,'start')}{label(227,119,'With trial',red,'start')}
    {label(57,48,'40',ink,'end')}{label(57,119,'20',ink,'end')}
    {label(179,206,'30')}{label(214,206,'40')}
    {label(19,26,'Im',gray,'start')}{label(377,211,'Re',gray)}
    {label(216,231,'Displacement in μm',gray)}
  </>),
} satisfies Figures
