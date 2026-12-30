import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, support, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const turn=(x:number,y:number,cw=true,color=red)=><g transform={`translate(`+x+` `+y+`) scale(`+(cw?1:-1)+` 1)`}>{path('M-16 0A16 16 0 1 1 0 16',1.8,color)}{path('M0 16L9 12V20Z',1.45,color,color)}</g>
const triad=(x:number,y:number)=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,-29.445,17,gray,true,1.3)}{arrow(0,0,29.445,17,gray,true,1.3)}{arrow(0,0,0,-34,gray,true,1.3)}{label(-40,26,'x',gray)}{label(40,26,'y',gray)}{label(0,-45,'z',gray)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const bar=(d:string)=><g>{path(d,9)}{path(d,5,wash)}</g>
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>

export default {
  1:drawing("Wire and sensor at A",
    "An isometric view shows tension directed from A toward B and the sensor axis from A toward C. The sensor line lies at constant z. The 490 N force acts along AB.", 255, <>
    {triad(337,88)}
    {path('M222 201L113.747 38.5',2)}
    {arrow(222,201,154.9,100.25)}
    {arrow(222,201,373.554,188.5,inside,true,1.6)}
    {node(222,201)}{node(113.747,38.5)}{node(373.554,188.5)}
    {label(220,226,'A')}{label(94,36,'B')}{label(392,193,'C')}
    {label(109,119,'490 N',red)}{label(315,222,'A to C',inside)}
  </>),
  2:drawing("Cables at the ring",
    "The ring is at the origin of the direction vectors. Cables A and B rise. Cable C lies in the horizontal plane. The load is 560 N downward along negative z. Anchor symbols specify directions only.", 277, <>
    {triad(352,119)}
    {path('M87.077 65L191 165L294.923 65 M191 165L156.359 25',2)}
    {node(87.077,65)}{node(156.359,25)}{node(294.923,65)}
    {label(67,61,'A')}{label(136,25,'C')}{label(310,56,'B')}
    {circle(191,165,9,wash,ink,2)}
    {arrow(191,175,191,251)}
    {label(237,246,'560 N',red)}
    {label(107,207,'Ring')}{path('M138 201L182 172',1.2,gray)}
  </>),
  3:drawing("Original actuator forces",
    "On the plate the upper 90 N force points right at y = 0.30 m. The lower 90 N force points left at y = 0.10 m. Positive y is upward and x points right.", 218, <>
    {rect(86,31,220,144,wash)}
    {arrow(213,58,343,58)}{arrow(175,136,45,136)}
    {label(277,48,'90 N',red)}{label(110,126,'90 N',red)}
    {label(100,64,'0.30 m',ink,'start')}{label(218,142,'0.10 m',ink,'start')}
    {cartAxes(340,187)}
  </>),
  4:drawing("Bent bracket at two supports",
    "A pin at A carries a bracket extending right and up to B. A roller at B has a normal pointing left and up in ratio three to four. The downward load acts at x = 2 m and the couple is clockwise. The member outline is schematic.", 282, <>
    {bar('M51 191H245V111L331 121')}
    {support(51,191)}
    <g transform="translate(331 121) rotate(36.87)">{support(0,0,true)}</g>
    {arrow(331,121,283,57,green,true)}
    {label(299,34,'(−3/5, 4/5)',green)}
    {label(30,188,'A')}{label(354,111,'B')}
    {arrow(191,79,191,185)}{label(191,64,'300 N',red)}
    {turn(101,118)}{label(101,92,'160 N·m',red)}
    {span(51,191,253,227,'2 m')}{span(191,331,253,227,'2 m')}
    {label(334,199,'(4, 1) m')}
  </>),
  6:drawing("Load on the rail",
    "Downward line load over 3 m starts at 1.00 kN/m and rises quadratically. The heights of the vertical load arrows follow the given intensity at their stations. No resultant is shown.", 225, <>
    {path('M50 153Q209 153 368 45V177H50Z',1.35,red,'var(--paper)')}
    {Array.from({length:9},(_,i)=><g key={i}>{arrow(50+39.75*i,153-108*(i/8)**2,50+39.75*i,176,red,false,1.45)}</g>)}
    {rect(45,177,328,10,wash)}
    {label(76,134,'1.00 kN/m',red)}{label(251,55,'w(x)',red)}
    {span(50,368,215,190,'3 m')}{label(34,180,'0')}{label(394,180,'x')}
  </>),
  7:drawing("Lines of action at the cut",
    "Two vertical forces act at x = 0 and x = 2 m. The axes of two cut bars meet at B = (3, 0) m. The third axis passes through (3, 2) m and rises three units per four to the right. No force directions are assumed on cut bars.", 278, <>
    {axis(34,195,397,195)}{label(400,184,'x')}
    {arrow(60,192,60,71)}{label(60,55,'30 kN',red)}
    {arrow(180,152,180,194)}{label(113,139,'10 kN',red)}
    {path('M160 135L311 21.75',2.4,inside)}
    {path('M240 75V195',1,gray,'none','4 4')}
    {circle(240,75,4,inside,inside)}{circle(240,195,4,ink)}
    {label(296,82,'(3, 2)',inside)}{label(300,183,'B (3, 0)')}
    {label(60,217,'0')}{label(180,217,'2')}{label(240,217,'3')}
    {path('M297 130H377V70',1.4,gray)}{label(337,151,'4',gray)}{label(392,107,'3',gray)}
    {label(199,255,'Stations in m',gray)}
  </>),
  8:drawing("Two cables and a weight",
    "Equal cables run from a lower ring to anchors at the same elevation. Angle θ is measured above the horizontal at the ring. The vertical load is W.", 207, <>
    {hatch(29,20,34,20)}{hatch(357,20,34,20)}
    {path('M46 40L210 117L374 40',2)}{axis(57,117,366,117)}
    {node(46,40)}{node(374,40)}{circle(210,117,7,paper,ink,2)}
    {path('M294 117A84 84 0 0 0 286.038 81.30',1.3,inside)}{label(313,103,'θ',inside)}
    {arrow(210,125,210,187)}{label(233,187,'W',red)}
  </>),
  9:drawing("Hinge and force application",
    "The hinge axis runs from O to Q. The given force acts through P. A dashed line locates P relative to O. The isometric axes at the right give the positive coordinate directions.", 244, <>
    {triad(345,90)}
    {path('M180 63L102.058 78',1.1,gray,'none','5 4')}
    {arrow(180,63,257.942,228,inside,true)}
    {arrow(102.058,78,136.699,158)}
    {node(180,63)}{node(102.058,78)}
    {label(84,74,'P')}{label(185,47,'O')}{label(278,229,'Q')}
    {label(259,144,'O to Q',inside)}
    {label(105,190,'(10, 30, −20) N',red)}
  </>),
  10:drawing("Link force conventions",
    "O is a ball joint. A, B and C lie two meters out along the x, y and z axes. Open arrows at those points show the chosen positive directions of the link forces. The solid arrow at D is the prescribed load. This is an isometric projection.", 264, <>
    {triad(354,66)}
    {path('M221 159L162.11 193 M221 159L279.89 193 M221 159V91 M221 159L132.665 40',2.2,gray)}
    {arrow(162.11,193,214.072,223,green,true)}{arrow(279.89,193,279.89,133,green,true)}{arrow(221,91,169.038,121,green,true)}
    {arrow(132.665,40,175.966,85)}
    {[ [221,159],[162.11,193],[279.89,193],[221,91],[132.665,40] ].map(([x,y],i)=><g key={i}>{node(x,y)}{label(x+[18,-19,18,17,-18][i],y+[0,9,10,-7,-4][i],['O','A','B','C','D'][i])}</g>)}
    {label(232,241,'+y',green)}{label(308,140,'+z',green)}{label(143,135,'+x',green)}
    {label(71,75,'Load',red)}
  </>),
  12:drawing("Two neighboring truss joints",
    "M, K and J lie in that order on a horizontal line. L is directly below J. From K the bar toward N goes 3 m left and 4 m up. Loads act down at K and to the right at J. The remaining lengths are illustrative.", 271, <>
    {bar('M65 164H297V230 M174 164L84 44')}
    {[ [65,164],[174,164],[297,164],[297,230],[84,44] ].map(([x,y],i)=><g key={i}>{node(x,y)}{label(i===1?x+16:x-15,y-13,['M','K','J','L','N'][i])}</g>)}
    {arrow(303,164,387,164)}{label(347,148,'6 kN',red)}
    {arrow(174,170,174,250)}{label(225,240,'12 kN',red)}
    {span(84,174,29,44,'3 m')}{height(219,44,164,181,'4 m')}
    {label(348,250,'NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
