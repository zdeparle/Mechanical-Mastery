import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

export default {
  1:drawing("Flat flange and drawn shell",
    "A section shows the flange on both sides and the curved formed region between them. The flange has 60 cm² total area and keeps its original 2.4 mm thickness. The developed shell mid-surface area is 540 cm².", 213, <>
    {path('M33 94H103 C122 94 122 175 166 175H252 C296 175 296 94 315 94H387',2,inside)}
    {path('M33 94H103 M315 94H387',5,ink)}
    {path('M71 91V60H346V91',1,gray)}{label(209,46,'Flange 60 cm² total')}
    {label(209,82,'2.4 mm at flange',gray)}{label(209,139,'540 cm²',inside)}
    {label(209,202,'Original sheet 420 cm²')}
  </>),
  2:drawing("Load relative to the build layers",
    "Two schematic sections show the critical load axes for the two alternatives. The first acts mainly across the layers and the second mainly along them. Arrows denote orientations only.", 191, <>
    {[41,233].map(x=><g key={x}>{rect(x,49,141,91,wash)}{[1,2,3,4,5,6].map(i=><g key={i}>{path('M'+x+' '+(49+13*i)+'h141',1,gray)}</g>)}</g>)}
    {arrow(111,133,111,56)}{arrow(241,95,367,95)}
    {label(111,31,'First')}{label(303,31,'Second')}{label(208,173,'Layers in section',gray)}
  </>),
  3:drawing("Two adhesive strips in plan",
    "A centered in-plane force of 12.0 kN acts parallel to two equal strips of width 18 mm. Shaded ends together lose 8 mm per strip. The split between ends is illustrative and strip length is unknown.", 209, <>
    {[56,128].map(y=><g key={y}>{rect(52,y,208,36,paper)}{hatch(52,y,8,36,5)}{hatch(252,y,8,36,5)}</g>)}
    {axis(23,110,390,110)}{arrow(261,110,389,110)}{label(332,94,'12.0 kN',red)}
    {span(52,260,35,50,'Length ?')}
    {path('M267 128H290V164H267',1,gray)}{label(337,152,'18 mm')}
    {label(179,195,'Excluded 8 mm per strip',gray)}
  </>),
  4:drawing("Bar supported on unequal pads",
    "The right pad lies 240 mm from the left datum. The feature is 400 mm from the same left datum. The right pad is 0.036 mm higher. Vertical deviations are exaggerated.", 238, <>
    {axis(22,129,397,129)}
    {path('M28 131.5L388 86.5L386 70.5L26 115.5Z',1.8,ink,wash)}
    {path('M33 159L48 129L63 159Z M225 159L240 105L255 159Z',1.6,ink,paper)}
    {hatch(21,159,255,11)}
    {axis(368,39,368,191)}{circle(368,80.875,5,paper,inside,2)}
    {path('M240 105H287V129H240',1,gray)}{label(335,145,'+0.036 mm')}
    {label(331,33,'Feature',inside)}{label(102,56,'Vertical NTS',gray)}
    {span(48,240,194,172,'240 mm')}{span(48,368,226,198,'400 mm')}
  </>),
  9:drawing("Press load against travel",
    "The load rises from zero to 90 kN over 4 mm and reaches 150 kN at 10 mm. The last point is 120 kN at 12 mm. Straight segments join the measurements.", 250, <>
    {path('M67 18V183H390',1.3)}
    {path('M67 93H167V183 M67 33H317V183 M67 63H367V183',1,gray,'none','4 4')}
    {path('M67 183L167 93L317 33L367 63',2,red)}
    {[[67,183],[167,93],[317,33],[367,63]].map(([x,y])=><g key={x}>{circle(x,y,4,paper,red,2)}</g>)}
    {label(41,38,'150')}{label(41,68,'120')}{label(41,99,'90')}
    {label(67,205,'0')}{label(167,205,'4')}{label(317,205,'10')}{label(367,205,'12')}
    {label(100,25,'kN',red)}{label(223,232,'Travel (mm)')}
  </>),
  11:drawing("Bend coupon in section",
    "The two straight portions total 88.0 mm and meet a 90° bend tangentially. The inner radius is 3.0 mm and sheet thickness is 2.50 mm. The split between straight portions is illustrative. The bend is enlarged.", 218, <>
    {path('M47 177H234A66 66 0 0 0 300 111V24H270V111A36 36 0 0 1 234 147H47Z',1.8,ink,wash)}
    {path('M234 136V188 M260 111H311',1,inside)}
    {path('M234 111L259.456 136.456 M234 111H183',1,gray)}
    {label(170,117,'R 3.0 mm',ink,'end')}{span(270,300,66,26,'2.50 mm')}
    {path('M90 91V61H120 M107 61A17 17 0 0 1 90 78',1.3,inside)}{label(133,65,'90°',inside,'start')}
    {label(209,205,'Straight portions 88.0 mm total',gray)}
  </>),
  14:drawing("Volume convention for a bushing",
    "A transverse section distinguishes the open bore from the porous wall. The stated 20.0 cm³ volume refers to the wall only and includes its pores. The drawing is schematic.", 185, <>
    {circle(128,92,72,wash)}{circle(128,92,37,paper)}
    {label(128,98,'Bore')}
    {path('M172 52L226 40H252',1,inside)}
    {label(264,46,'Wall volume',inside,'start')}{label(307,85,'20.0 cm³')}{label(307,111,'with pores')}
    {label(305,149,'Section · NTS',gray)}
  </>),
  16:drawing("Seam spacing and point radius",
    "The seams are 180 mm apart. The upper one shortens 0.24 mm more. A separate sketch places a reference point 600 mm from the axis. The tangent at the point is marked with no shift or angular value shown.", 219, <>
    {rect(32,37,131,104,paper)}
    {path('M32 52H163 M32 126H163',2.3,inside)}{path('M168 52H194V126H168',1,gray)}
    {label(191,95,'180 mm')}{label(109,24,'Upper seam',inside)}
    {label(117,164,'0.24 mm more')}{label(116,185,'shortening')}
    {path('M241 88H371',1.6)}{circle(241,88,5,wash)}{axis(371,38,371,153)}{circle(371,88,5,inside,inside)}
    {label(302,75,'600 mm')}{label(249,115,'Axis')}{label(360,178,'Tangent',gray)}
    {label(228,210,'Separate scales',gray)}
  </>),
  19:drawing("Routes for a single order",
    "Of 1000 starts, 880 pass immediately, 90 go to rework and 30 go directly to scrap. Rework recovers 72. The unrecovered count and overall accepted count are left open. Branches are schematic.", 209, <>
    {rect(16,72,86,58,wash,ink,3)}{label(59,94,'1000')}{label(59,116,'starts')}
    {path('M102 101H123V41M123 101V162',1.6)}
    {arrow(123,41,164,41,ink,true)}{arrow(123,101,164,101,ink,true)}{arrow(123,162,164,162,ink,true)}
    {label(175,47,'880 pass',ink,'start')}{label(175,107,'90 rework',ink,'start')}{label(175,168,'30 scrap',ink,'start')}
    {path('M266 101H296',1.5)}{arrow(296,101,296,47,green,true)}{arrow(296,101,296,158,ink,true)}
    {label(306,33,'72',green,'start')}{label(307,55,'recovered',green,'start')}
    {label(307,164,'Scrap ?',ink,'start')}
  </>),
} satisfies Record<number,Drawing>
