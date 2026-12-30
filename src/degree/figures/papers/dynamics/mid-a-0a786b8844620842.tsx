import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, span, hatch, hub, coil, type Drawing} from '../../Ink'

export default {
  1:drawing("Carriage on the upper guide",
    "The upper half of an ellipse has horizontal semiaxis 5 m and vertical semiaxis 2 m. The carriage at (3, 1.6) m has a horizontal velocity component of 2 m/s to the right.", 204, <>
    {axis(20,151,401,151)}{axis(210,25,210,174)}
    {path('M50 151A160 64 0 0 1 370 151',11)}{path('M50 151A160 64 0 0 1 370 151',7,wash)}
    {path('M306 151V99.8H210',1,gray,'none','4 4')}
    {circle(306,99.8,8,paper,red,2)}{circle(306,99.8,2.5,red,red)}
    {arrow(306,99.8,394,99.8,motion)}{label(357,87,'2 m/s',motion)}
    {path('M306 88V54H269',1,gray)}{label(264,59,'(3, 1.6) m',ink,'end')}
    {label(210,24,'y',gray)}{label(403,142,'x',gray)}
    {label(50,174,'−5 m')}{label(370,174,'5 m')}{label(198,165,'O')}
  </>),
  3:drawing("Spring at a turning point",
    "A particle lies 1.20 m from fixed O on a radial spring of stiffness 18 N/m. Its velocity of 1.50 m/s is perpendicular to the spring. One sense of travel is shown.", 201, <>
    {axis(38,128,336,128)}{coil(79,128,301,9,13)}
    {circle(76,128,7,ink)}{label(56,116,'O')}{label(189,101,'18 N/m')}
    {circle(316,128,15,wash,ink,2)}{circle(316,128,2,ink)}
    {arrow(316,110,316,25,motion)}{label(299,46,'1.50 m/s',motion,'end')}
    {path('M299 128V111H316',1.2,gray)}
    {label(339,134,'2.0 kg',ink,'start')}{span(76,316,183,151,'1.20 m')}
  </>),
  6:drawing("Arm entering an oblique guide",
    "B lies 0.40 m right and 0.30 m above A. The guide through B rises two units per unit to the right. A moves with components (2, −1) m/s.", 259, <>
    {path('M186 198L276 18 M204 207L294 27',2)}
    {axis(194,207,289,17)}
    <g transform="translate(258 78) rotate(-63.435)">{rect(-27,-11,54,22,paper,ink,4)}</g>
    {path('M98 198L258 78',14)}{path('M98 198L258 78',10,wash)}
    {circle(258,78,5)}{circle(98,198,5)}{label(279,82,'B')}{label(82,189,'A')}
    {label(310,47,'(1, 2)',ink,'start')}
    {path('M251 78H42 M90 198H42 M49 78V198',1,gray)}{label(49,144,'0.30 m',ink,'middle',15)}
    {span(98,258,249,226,'0.40 m')}
    {arrow(98,198,142,220,motion)}{label(242,186,'(2, −1) m/s',motion,'start')}
    {path('M147 218L230 181',1,gray)}
  </>),
  7:drawing("Sleeve and translating origin",
    "The guide extends right from O to a sleeve at 0.60 m. The origin accelerates upward at 1.2 m/s² while the sleeve travels inward at 0.40 m/s relative to the guide. Angular velocity and acceleration are counterclockwise.", 223, <>
    {rect(87,127,304,16,wash,ink,6)}{axis(53,135,405,135)}
    {hub(95,135,17)}{label(66,143,'O')}
    {rect(303,112,50,46,paper,ink,5)}{rect(312,119,32,32,wash,gray,4)}{circle(328,135,4)}
    {arrow(95,115,95,39,green,true)}{label(95,25,'1.2 m/s²',green)}
    {arrow(328,90,229,90,motion)}{label(279,76,'0.40 m/s',motion)}
    {path('M154 131A59 59 0 0 0 129 86',1.8,motion,'none','6 4')}{arrow(130,87,117,80,motion)}
    {label(156,29,'3 rad/s',motion,'start')}{label(156,50,'5 rad/s²',motion,'start')}
    {span(95,328,205,163,'0.60 m')}
  </>),
  8:drawing("Cable at the specified instant",
    "One slider lies to the left of a fixed pulley. A cable wraps the fixed pulley, goes down around a pulley on the second slider and returns to a fixed anchor. Both coordinates increase away from the fixed end hardware.", 230, <>
    {path('M12 19H116M12 62H116',1.5,gray)}{rect(36,25,65,31,wash,ink,3)}{circle(101,40,4,red,red)}
    {hub(237,64,24)}{hub(286,154,25)}
    {hatch(288,19,48,9)}{path('M311 28V38',3)}{circle(311,40,4)}
    {path('M101 40H237A24 24 0 0 1 261 64V154A25 25 0 0 0 311 154V40',2.4,red)}
    {path('M280 154V190H292V154A6 6 0 0 0 280 154Z',1.4,ink,wash)}{circle(286,154,2)}
    {rect(239,190,94,27,wash,ink,2)}{path('M233 183V223 M339 183V223',1.4)}
    {arrow(205,78,133,78,motion)}{label(168,99,'+x',motion)}
    {arrow(370,74,370,156,motion)}{label(391,117,'+y',motion)}
    {label(78,159,'Current path',gray)}{label(78,181,'NTS',gray)}
  </>),
  9:drawing("Plan view of the spiral",
    "The path starts at a positive radius on the horizontal axis and winds outward counterclockwise. A straight line joins O to the bead at θ = 2 rad. The positive radius direction is away from O.", 230, <>
    {axis(69,182,363,182)}{axis(191,200,191,18)}
    {path(Array.from({length:141},(_,j)=>{const a=j/50,r=320*(.20+.1*a);return (j?'L':'M')+(191+r*Math.cos(a))+' '+(182-r*Math.sin(a))}).join(''),2.4)}
    {path('M191 182L137.733 65.61',1.2,gray)}
    {arrow(137.733,65.61,115.25,16.55,green,true)}{label(91,23,'+r',green)}
    {circle(137.733,65.61,7,paper,red,2)}{circle(191,182,3,ink)}
    {path('M233 182A42 42 0 0 0 173.52 143.81',1.3,motion)}
    {label(225,131,'2 rad',motion)}{label(179,204,'O')}
    {label(311,169,'θ = 0',gray)}
  </>),
} satisfies Record<number,Drawing>
