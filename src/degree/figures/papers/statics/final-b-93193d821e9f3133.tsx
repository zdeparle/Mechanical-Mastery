import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, span, hatch, support, hub, type Drawing} from '../../Ink'

const turn=(x:number,y:number,cw=true,color=red)=><g transform={`translate(`+x+` `+y+`) scale(`+(cw?1:-1)+` 1)`}>{path('M-16 0A16 16 0 1 1 0 16',1.8,color)}{path('M0 16L9 12V20Z',1.45,color,color)}</g>
const triad=(x:number,y:number)=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,-29.445,17,gray,true,1.3)}{arrow(0,0,29.445,17,gray,true,1.3)}{arrow(0,0,0,-34,gray,true,1.3)}{label(-40,26,'x',gray)}{label(40,26,'y',gray)}{label(0,-45,'z',gray)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const bar=(d:string)=><g>{path(d,9)}{path(d,5,wash)}</g>
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>

export default {
  1:drawing("Two rigid arch pieces",
    "A and B are pinned to ground 6 m apart. Internal hinge C is 2 m right of A and 3 m above it. The 18 kN downward load acts on the right piece at x = 4 m. The member profiles are illustrative.", 294, <>
    {bar('M52 200Q68 63 152 50 Q301 51 352 200')}
    {support(52,200)}{support(352,200)}{node(152,50)}
    {label(142,29,'C (2, 3)')}{label(32,187,'A')}{label(372,188,'B')}
    {arrow(252,19,252,70)}{label(298,33,'18 kN',red)}
    {path('M252 81V230',1,gray,'none','4 4')}
    {span(52,252,253,235,'4 m')}
    {label(333,268,'B (6, 0) m')}
  </>),
  2:drawing("Inclined strut at the cut",
    "The retained portion rises 3 units as it runs 4 rightward. A force of (450, −100) N acts at its end. The 80 N weight has a schematic position. The given couple is omitted since its sense is unspecified.", 238, <>
    {bar('M69 188L261 44')}
    {path('M54 168L84 208',2.3,inside)}
    {arrow(261,44,387,72)}{label(319,29,'(450, −100) N',red)}
    {arrow(173,110,173,194)}{label(218,181,'80 N',red)}
    {path('M75 144V75H167',1.2,gray)}
    {label(55,114,'3')}{label(121,63,'4')}{label(47,221,'Cut',inside)}
  </>),
  4:drawing("Loaded span and overhang",
    "The first 4 m from the pin carry 3 kN/m downward through the station of the roller. The beam continues to x = 5 m with a 6 kN downward load at the free tip. There is no hinge over the roller.", 224, <>
    {beam(35,385,122)}
    {support(35,122)}{support(315,122,true)}
    {path('M35 48H315',1.6,red)}
    {Array.from({length:9},(_,i)=><g key={i}>{arrow(35+35*i,48,35+35*i,108,red,false,1.55)}</g>)}
    {label(175,31,'3 kN/m',red)}{arrow(385,34,385,108)}{label(381,20,'6 kN',red)}
    {span(35,315,182,161,'4 m')}{span(35,385,211,183,'5 m')}
  </>),
  5:drawing("Rope parallel to a slope",
    "The load W acts vertically down on a block on a 30° slope. The rope pulls uphill parallel to the plane. The friction coefficient is 0.400. Neither friction nor the normal contact force is drawn.", 246, <>
    {path('M38 215L375.75 20V215Z',1.65,ink,wash)}
    <g transform="translate(199 122.046) rotate(-30)">{rect(-45,-53,90,53,paper,ink,2)}{arrow(45,-26.5,147,-26.5)}</g>
    {arrow(185.75,99.096,185.75,191)}
    {label(206,188,'W',red)}{label(278,35,'T',red)}
    {path('M112 215A74 74 0 0 0 102.086 178',1.4,gray)}
    {label(137,198,'30°')}{label(284,162,'μ = 0.400')}
  </>),
  6:drawing("Wedge beneath a guided block",
    "The top of the wedge falls by 15° to the right. A horizontal push acts to the right. A 3.00 kN block rests on this face between vertical guides. The floor and guides are smooth. Friction acts only at the wedge interface.", 260, <>
    {hatch(56,226,342,15)}
    {path('M102 226V129L374 201.882V226Z',1.8,ink,wash)}
    {path('M174 62H302V182.59L174 148.292Z',1.8,ink,paper)}
    {rect(161,50,13,89,wash)}{rect(302,50,13,89,wash)}
    {path('M174 148.292L302 182.59',2.6,inside)}
    {arrow(238,14,238,93)}{label(238,114,'3.00 kN',red)}
    {arrow(19,181,100,181)}{label(49,166,'P',red)}
    {path('M102 129H162M152 129A50 50 0 0 1 150.3 141.94',1.3,gray)}
    {label(124,117,'15°')}
    {label(241,204,'μ = 0.200',inside)}
  </>),
  7:drawing("Collar on a spatial rod",
    "The rod through the collar points along (2, −3, 6). The cable runs toward (−2, −1, 2) relative to the collar. The applied load has components (80, −100, −200) N. The view is isometric. The reaction is omitted.", 286, <>
    {triad(349,88)}
    {bar('M68.417 14L224.301 248')}
    {path('M181 183L221.703 18.5',2,inside)}
    <g transform="translate(181 183) rotate(56.33)">{rect(-23,-15,46,30,paper,ink,3)}</g>
    {arrow(181,183,118.646,259)}{node(181,183)}
    {label(66,86,'Rod')}{label(252,33,'Cable',inside)}
    {label(256,174,'Collar')}{label(204,277,'(80, −100, −200) N',red)}
  </>),
  9:drawing("Two applied forces",
    "Two forces act at (0.200, 0.500) m and (0.800, 0.300) m. The first points right and down with components (3, −4) kN and the second points left and up with components (−3, 4) kN. Arrows share a force scale.", 245, <>
    {arrow(62,206,62,19,gray,true,1.3)}{arrow(62,206,397,206,gray,true,1.3)}
    {label(39,25,'y')}{label(392,229,'x')}
    {arrow(122,56,173,124)}{arrow(302,116,251,48)}
    {node(122,56)}{node(302,116)}
    {label(135,39,'(0.200, 0.500) m')}{label(313,143,'(0.800, 0.300) m')}
    {label(131,152,'(3, −4) kN',red)}{label(326,30,'(−3, 4) kN',red)}
    {label(46,225,'O',gray)}
  </>),
  10:drawing("Apex load and tie",
    "Two 0.500 m bars meet at an upper pin. The lower pins are 0.800 m apart and connected by a horizontal tie. The left foot is fixed in position and the other can slide horizontally. The apex load is 1.20 kN downward.", 269, <>
    {bar('M66 188L210 80L354 188')}
    {path('M66 188H354',3,inside)}
    {support(66,188)}{support(354,188,true)}
    {node(210,80)}
    {arrow(210,22,210,74)}{label(270,38,'1.20 kN',red)}
    {label(105,123,'0.500 m')}{label(315,123,'0.500 m')}
    {label(210,177,'Tie',inside)}
    {span(66,354,250,225,'0.800 m')}
  </>),
  11:drawing("Boom and two load lines",
    "An illustrative boom runs from ground pin O to cable attachment A. The vertical weight line through G meets the cable line at Q. Both load lines are extended to show the intersection. No pin force is drawn.", 264, <>
    {bar('M63 170L340 170')}
    {support(63,170)}
    {path('M178 52V174 M178 52L340 170',1.3,gray,'none','5 4')}
    {arrow(340,170,218.5,81.5)}{arrow(178,170,178,235)}
    {node(340,170)}{node(178,170)}{node(178,52)}
    {label(43,158,'O')}{label(358,167,'A')}{label(160,154,'G')}{label(160,40,'Q')}
    {label(291,85,'Cable',red)}{label(202,231,'W',red)}{label(334,246,'NTS',gray)}
  </>),
  13:drawing("Looking down the x axis",
    "Viewed from positive x, y points right and z up. The stay joins A to Q and the hinge lies at O. The 300 N load line is at y = 0.40 m, the 120 N load line at z = 0.50 m. The 36 N·m torque points along positive x.", 318, <>
    {path('M134.8 37.6L275.8 225.6',2.3)}
    {node(134.8,37.6)}{node(275.8,225.6)}{node(247.6,263.2)}
    {label(117,31,'Q')}{label(293,221,'A')}{label(235,283,'O')}
    {arrow(266.4,121,266.4,201)}{label(312,115,'300 N',red)}
    {arrow(112.6,239.7,207.6,239.7)}{label(153,224,'120 N',red)}
    {turn(341,250,false)}{label(341,289,'36 N·m',red)}
    {cartAxes(39,117,'y','z')}
    {label(328,150,'y = 0.40 m',gray)}{label(148,265,'z = 0.50 m',gray)}
  </>),
  14:drawing("Two nearby cuts",
    "The 3 kN downward load and 10 kN·m clockwise couple act at the bracket station. Dashed traces mark cuts on either side of that station. Their spacing is exaggerated.", 205, <>
    {beam(27,389,132)}
    {rect(194,96,32,23,wash)}
    {arrow(210,23,210,95)}{label(174,34,'3 kN',red)}
    {turn(240,67)}{path('M230 83L219 94',1.1,red)}{label(326,74,'10 kN·m',red)}
    {path('M162 84V157M278 84V157',1.4,inside,'none','5 4')}
    {label(146,179,'Left',inside)}{label(279,179,'Right',inside)}
  </>),
  15:drawing("Belt on a fixed pulley",
    "A belt wraps the left half of a 100 mm radius pulley. Its two straight portions run right. The tension limit on the tight side is 1200 N. The choice of which span is on top is illustrative.", 220, <>
    {circle(128,105,76,wash)}{hub(128,105,15)}
    {path('M382 29H128A76 76 0 0 0 128 181H382',3,inside)}
    {path('M128 29V181',1.1,gray,'none','6 4')}
    {label(301,56,'Tight ≤1200 N')}{label(298,166,'Slack')}
    {label(73,112,'180°',inside)}{label(127,211,'R100 mm',gray)}
  </>),
  17:drawing("Sign frame and fitting",
    "A wire frame joins A at the origin to B at (4, 0) m and C at (4, 3) m, then returns to A. Each segment has uniform line density 2.00 kg/m. A 6.00 kg fitting is attached at A.", 262, <>
    {bar('M86 210H326V30Z')}
    {circle(86,210,13,wash,ink,2)}{circle(86,210,5,red,red)}
    {label(72,244,'A (0, 0)')}{label(321,242,'B (4, 0)')}{label(359,22,'C (4, 3)')}
    {path('M82 194L63 130',1.1,gray)}
    {label(60,116,'6.00 kg',red)}{label(142,52,'2.00 kg/m')}{path('M164 61L208 116',1.1,gray)}
    {label(198,246,'m',gray)}
  </>),
  18:drawing("Unloaded interior joint",
    "Two collinear bars terminate at one interior pin. There is no applied force and no support at this joint. The rest of the truss is outside this local view.", 126, <>
    {bar('M44 53H376')}{circle(210,53,9,paper,ink,2)}
    {path('M37 43L47 63 M372 43L382 63',1.8,inside)}
    {label(210,93,'Pin')}{label(113,36,'Bar')}{label(307,36,'Bar')}
  </>),
  19:drawing("Rope and sled",
    "A variable-angle rope pulls upward and to the right. Angle θ is measured from the floor direction. The 800 N weight acts downward. No friction or normal force is shown. This angle is illustrative.", 235, <>
    {hatch(35,180,355,14)}{rect(87,104,113,76,wash,ink,6)}
    {path('M144 142H378',1,gray,'none','7 4')}
    {arrow(144,142,353,57)}{arrow(144,142,144,175)}
    {circle(144,142,3,ink)}
    {path('M227 142A83 83 0 0 0 220.88 110.72',1.35,inside)}
    {label(251,130,'θ',inside)}{label(115,163,'800 N',red)}{label(355,42,'T',red)}
    {label(210,222,'μ = 0.750 · angle NTS',gray)}
  </>),
  20:drawing("Arm at the specified angle",
    "A 1.00 m arm points down and right at 30° counterclockwise from the downward vertical. A torsional spring at the pivot is relaxed at zero angle. The tip carries 50 N downward and 80 N to the right.", 290, <>
    {axis(133,38,133,232)}
    {bar('M133 46L219 194.956')}
    {circle(133,46,17,wash)}{node(133,46)}
    {path('M133 46a5 5 0 1 0 10 0a10 10 0 1 0 -20 0a15 15 0 1 0 30 0',1.75,inside)}
    {path('M133 134A88 88 0 0 0 177 122.21',1.4,inside)}
    {label(160,155,'30°',inside)}{label(88,231,'θ = 0',gray)}
    {label(215,105,'1.00 m')}{label(176,35,'k',inside)}
    {arrow(219,194.956,323,194.956)}{arrow(219,194.956,219,259.956)}{node(219,194.956)}
    {label(291,180,'80 N',red)}{label(258,262,'50 N',red)}
  </>),
} satisfies Record<number,Drawing>
