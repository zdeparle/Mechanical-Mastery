import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hub, type Drawing} from '../../Ink'

export default {
  4:drawing("Two intervals on a seam",
    "Over the first 60 mm the electrical energy is 18 kJ with net fraction 0.70. The next 90 mm uses 27 kJ with fraction 0.80. Bar lengths represent distance only.", 173, <>
    {rect(39,80,138,24,wash)}{rect(177,80,207,24,paper)}
    {label(108,34,'18 kJ')}{label(108,60,'0.70 net',inside)}
    {label(281,34,'27 kJ')}{label(281,60,'0.80 net',inside)}
    {span(39,177,147,110,'60 mm')}{span(177,384,147,110,'90 mm')}
  </>),
  5:drawing("Planar locating contacts",
    "Two separated contacts beneath the plate have upward normals. The third lies on the left edge with its normal to the right. All contacts are maintained. The arrows represent directions only.", 207, <>
    {rect(79,26,296,130,wash)}
    {circle(171,167,11,paper)}{circle(322,167,11,paper)}{circle(68,91,11,paper)}
    {arrow(171,156,171,89,green,true)}{arrow(322,156,322,89,green,true)}{arrow(79,91,146,91,green,true)}
    {label(171,72,'n₁',green)}{label(322,72,'n₂',green)}{label(112,78,'n₃',green)}
    {label(247,137,'Plate')}{label(210,192,'Normals',gray)}
  </>),
  8:drawing("Slug before and after forming",
    "End views show the initial diameter of 20 mm and the final diameter of 25 mm at the same scale. Initial height is 50 mm along the viewing direction. The final height is unknown.", 215, <>
    {circle(105,110,55,wash)}{circle(310,110,68.75,wash)}
    {axis(33,110,178,110)}{axis(224,110,396,110)}
    {span(50,160,34,101,'20 mm')}{span(241.25,378.75,33,103,'25 mm')}
    {label(103,199,'Height 50 mm')}{label(311,199,'Height ?')}
  </>),
  9:drawing("Repeat visits to one finishing station",
    "The forming station can start 84 pieces per hour and 90 percent advance. One finishing station supplies 78 visits per hour shared across all visits. Twenty percent return for visit two, and one quarter of those return again.", 206, <>
    {rect(18,30,119,59,wash)}{label(77,53,'Forming')}{label(77,77,'84 starts/h')}
    {arrow(137,60,190,60,green,true)}{label(164,43,'90%',green)}
    {rect(190,22,212,161,paper)}
    {label(296,47,'One finisher')}{label(296,70,'78 visits/h',inside)}
    {circle(222,99,15,wash)}{circle(369,99,15,wash)}{circle(369,155,15,wash)}
    {label(222,105,'1')}{label(369,105,'2')}{label(369,161,'3')}
    {arrow(237,99,354,99,ink,true)}{label(296,94,'20%')}
    {arrow(369,114,369,140,ink,true)}{label(340,142,'One quarter',ink,'end')}
    {label(103,133,'Inside arrows')}{label(103,156,'show revisits',gray)}
  </>),
  11:drawing("Sheet outline and four openings",
    "The outside rectangle measures 60 by 40 mm. Four holes each have diameter 8 mm. The hole locations are schematic. The two colors distinguish separate cutting stages.", 244, <>
    {rect(70,55,219,146,paper,inside)}
    {[107,252].map(x=><g key={x}>{circle(x,93,14.6,wash)}{circle(x,163,14.6,wash)}</g>)}
    {span(70,289,40,51,'60 mm')}
    {path('M295 55H356V201H295',1,gray)}{label(356,134,'40 mm')}
    {label(178,123,'Holes')}{label(178,148,'Ø8 mm')}{label(180,228,'Outline',inside)}
  </>),
  12:drawing("Two directions on a square cavity",
    "The square shown is the original cavity. The flow direction runs horizontally with 2.0 percent shrinkage. The transverse direction has 0.5 percent shrinkage. The conditioned part is omitted.", 204, <>
    {rect(112,24,154,154,wash)}
    {arrow(131,101,247,101,green,true)}{label(186,87,'Flow',green)}{label(187,134,'2.0%')}
    {arrow(295,168,295,34,ink,true)}{label(351,94,'Across')}{label(351,118,'0.5%')}
  </>),
  14:drawing("Fastener line and applied force",
    "Two fasteners sit on one vertical line 100 mm apart. A downward force of 4.0 kN acts 75 mm to the right of their common center in the plane of the plate. No reactions are shown.", 222, <>
    {rect(102,47,222,150,wash,ink,5)}
    {axis(165,34,165,207)}{axis(92,122,359,122)}
    {circle(165,62,9,paper)}{circle(165,182,9,paper)}{circle(165,122,4,ink)}
    {path('M151 62H58V182H151',1,gray)}{label(58,128,'100 mm')}
    {span(165,255,34,43,'75 mm')}
    {arrow(255,76,255,168)}{label(366,106,'4.0 kN',red)}
  </>),
  15:drawing("Two cutter configurations",
    "Both cutters have the same swept diameter. The left has two equally spaced effective teeth. The right has four. Markers denote tooth locations only, shown at an arbitrary instant.", 195, <>
    {[108,310].map((x,i)=><g key={x}>{circle(x,101,54,wash)}{hub(x,101,16)}{[0,180,...(i?[90,270]:[])].map(a=><g key={a} transform={'translate('+x+' 101) rotate('+a+')'}>{rect(40,-6,13.6656,12,paper,inside)}</g>)}</g>)}
    {label(108,28,'Two teeth')}{label(310,28,'Four teeth')}{label(210,184,'Same diameter',gray)}
  </>),
  20:drawing("An offset pilot before boring",
    "An end view compares the existing pilot with the larger finished bore. The axes are parallel, with offset e exaggerated for clarity. The final diameter lies between 42.00 and 42.04 mm. Pilot size and stock are schematic.", 239, <>
    {circle(141,110,94,wash,inside,2)}{circle(166,110,61,paper)}
    {axis(25,110,257,110)}{axis(141,13,141,214)}{axis(166,36,166,214)}
    {circle(141,110,3,inside)}{circle(166,110,3,ink)}
    {span(141,166,226,184,'e')}
    {path('M203 39L232 22H274',1,inside)}{label(322,31,'Finished',inside)}
    {label(326,55,'42.00 to')}{label(326,79,'42.04 mm')}
    {path('M208 154L244 175H267',1,ink)}{label(321,151,'Pilot')}
    {label(336,178,'≤40.70 mm')}{label(331,215,'End view · NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
