import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

export default {
  1:drawing("Parallel axes in an annulus",
    "A plan view shows an axis through the center, a catalog axis through the outer rim and a target beyond the rim on the same radius. The three axes are normal to the page. The proportions are schematic.", 207, <>
    {circle(140,102,84,wash)}{circle(140,102,44,paper)}{axis(22,102,392,102)}
    {[140,224,341].map(x=><g key={x}>{circle(x,102,8)}{circle(x,102,2.7,ink)}</g>)}
    {label(140,130,'Center',gray)}{label(254,82,'Rim')}{label(341,82,'Target',red)}
    {label(361,178,'NTS',gray)}
  </>),
  3:drawing("Relative position of the tool tips",
    "The two tool tips are joined by a rigid bar. At this instant B lies 0.60 m right and 0.80 m above A. No tool is identified as a fixed support.", 232, <>
    {path('M131 181L239 37',16)}{path('M131 181L239 37',12,wash)}
    {circle(131,181,9,paper,red,2)}{circle(239,37,9,paper,red,2)}
    {label(111,168,'A')}{label(221,27,'B')}{label(161,97,'L')}
    {path('M248 37H312V181H151',1,gray)}{label(312,114,'0.80 m')}
    {span(131,239,218,191,'0.60 m')}
  </>),
  6:drawing("Position along a cubic guide",
    "The curve y = x³/48 uses the same metre scale on both axes. The marked point has x = 4.0 m. Neither the tangent nor the center of curvature is shown.", 218, <>
    {axis(35,172,386,172)}{axis(60,193,60,12)}
    {path(Array.from({length:261},(_,j)=>{const x=j/50;return (j?'L':'M')+(60+52*x)+' '+(172-52*x**3/48)}).join(''),2.5)}
    {path('M268 172V102.667',1,gray,'none','3 3')}{circle(268,102.667,5,paper,red,2)}
    {label(268,196,'4.0 m')}{label(385,159,'x',gray)}{label(39,24,'y',gray)}{label(161,73,'y = x³/48')}{label(58,196,'O')}
  </>),
  7:drawing("Bearings on the precessing shaft",
    "The +y axis points right along the shaft. The two bearings are 0.25 m either side of G. The 120 N weight acts down at G. Spin momentum points along +y and precession is about upward +z.", 251, <>
    {rect(50,103,320,14,wash,ink,5)}
    {[91,329].map(x=><g key={x}>{rect(x-18,89,36,42,wash,ink,4)}{rect(x-18,102,36,16,paper)}{hatch(x-24,131,48,9)}</g>)}
    {rect(183,62,54,96,wash,ink,10)}
    {axis(20,110,398,110)}{axis(210,17,210,185)}
    {arrow(210,110,210,16,motion)}{arrow(210,110,393,110,motion)}
    {label(228,27,'+z',motion)}{label(387,92,'+y',motion)}
    {label(139,48,'1.20 rad/s',motion)}{label(319,65,'18 kg·m²/s',motion)}
    {arrow(210,110,210,202)}{label(229,184,'120 N',red,'start')}
    {circle(210,110,4)}{label(191,100,'G')}
    {span(91,210,232,207,'0.25 m')}{span(210,329,232,207,'0.25 m')}
    {path('M91 142V208 M329 142V208',1,gray)}
  </>),
  10:drawing("Pin loaded along a crank radius",
    "A vertical yoke slot surrounds a pin to the right of the shaft center. The pin experiences 80 N to the right. Crank angular acceleration is 15 rad/s² counterclockwise. No motor or shaft reaction is indicated.", 214, <>
    {rect(241,19,51,176,wash,ink,12)}{rect(254,32,25,150,paper,ink,11)}
    {rect(70,90,197,33,wash,ink,14)}{axis(35,106.5,400,106.5)}
    {hub(86,106.5,24)}{circle(266.5,106.5,12.5,paper,ink,2)}
    {arrow(266.5,106.5,385,106.5)}{label(340,91,'80 N',red)}
    {path('M134 80A52 52 0 0 0 56 64',1.8,motion,'none','6 4')}{arrow(56,64,46,74,motion)}
    {label(97,34,'15 rad/s²',motion)}{label(90,153,'Shaft')}
    {path('M267 167H325',1,gray)}{label(333,173,'Slot',ink,'start')}
    {label(78,194,'NTS',gray)}
  </>),
  12:drawing("Right triangular lamina",
    "The horizontal leg measures 0.60 m and the vertical leg 0.40 m. The indicated rotation axis is perpendicular to the lamina through the right-angle vertex.", 243, <>
    {path('M111 187V27L351 187Z',1.9,ink,wash)}
    {axis(76,187,398,187)}{axis(111,199,111,10)}
    {circle(111,187,8,paper,red,1.7)}{circle(111,187,3,red,red)}
    {path('M100 27H51V187H96',1,gray)}{label(50,111,'0.40 m')}
    {span(111,351,227,200,'0.60 m')}{label(186,143,'9 kg')}
    {label(399,178,'x',gray)}{label(131,27,'y',gray)}
  </>),
  14:drawing("Initial spin and translation",
    "The center moves to the right at 3.0 m/s. Both the initial spin of 2.0 rad/s and the applied couple of 0.60 N·m are counterclockwise. No friction direction is shown.", 231, <>
    {hatch(27,209,366,10)}{circle(181,137,72,wash,ink,1.8)}
    {axis(65,137,378,137)}{circle(181,137,5)}
    {arrow(181,137,365,137,motion)}{label(327,121,'3.0 m/s',motion)}
    {path('M229 125A49 49 0 0 0 141 108',1.8,motion,'none','6 4')}{arrow(141,108,136,119,motion)}
    {path('M255 73A98 98 0 0 0 94 92',2,red)}{arrow(94,92,89,104)}
    {label(185,27,'0.60 N·m',red)}
    {path('M233 104L287 73H372',1,gray)}{label(333,62,'2.0 rad/s',motion)}
    {path('M181 137L130.1 187.9',1.2,gray)}{label(102,182,'0.30 m',ink,'end')}
  </>),
  15:drawing("Pin in a translating slot",
    "The pin P is 0.20 m right and 0.40 m above O. Its bar rotates counterclockwise. The slot rises at 45° inside a plate guided horizontally. No sliding speed is marked.", 264, <>
    {rect(143,21,194,120,wash,ink,5)}
    {path('M123 14H349M123 148H349',1.6,gray)}
    {path('M182 121L264 39',25)}{path('M182 121L264 39',21,paper)}
    {axis(165,138,281,22)}
    {path('M153 220L223 80',14)}{path('M153 220L223 80',10,paper)}
    {circle(223,80,10,paper,red,1.8)}{hub(153,220,14)}
    {label(201,68,'P')}{label(128,228,'O')}
    {path('M235 80H387V220H168',1,gray)}{label(379,155,'0.40 m',ink,'middle',15)}
    {path('M256 80A33 33 0 0 0 246.3 56.7',1.2,gray)}{label(281,64,'45°')}
    {path('M166 180A42 42 0 0 0 116 199',1.7,motion,'none','6 4')}{arrow(116,199,112,211,motion)}
    {label(67,179,'+5 rad/s',motion)}
    {span(153,223,251,236,'0.20 m')}
  </>),
  19:drawing("Offset strike in plan view",
    "A 2 kg particle approaches from the left at 6 m/s. The horizontal contact normal passes through P, 0.25 m above the free plate’s center G. Only the local contact face is shown.", 230, <>
    {axis(28,71,386,71)}
    {path('M262 25V119',2.5)}{path('M262 25l12 7l12 -7h35M262 119l12 -7l12 7h35',1,gray)}
    {circle(110,71,15,wash)}{label(110,110,'2 kg')}
    {arrow(130,71,232,71,motion)}{label(181,55,'6 m/s',motion)}
    {circle(262,71,4,red,red)}{label(245,52,'P')}
    {path('M262 123V181H352V71',1,gray)}{circle(262,181,5)}{label(245,187,'G')}
    {label(353,130,'0.25 m')}{label(153,210,'Local face · NTS',gray)}
  </>),
  20:drawing("Yoke at a quarter turn",
    "The crank stands 0.10 m vertically above O at 90°. Its pin lies inside a vertical slot in the yoke. A viscous damper of 30 N·s/m connects the yoke to a fixed support along x.", 240, <>
    {path('M64 18H218M64 206H218',1.6,gray)}
    {rect(111,25,54,174,wash,ink,9)}{rect(126,37,24,149,paper,ink,10)}
    {rect(129,57,18,106,paper,ink,8)}{circle(138,57,12,paper,red,1.8)}{hub(138,163,17)}
    {axis(138,163,235,163)}{label(97,186,'O')}
    {path('M168 163A30 30 0 0 0 138 133',1.2,gray)}{label(193,149,'90°')}
    {path('M122 57H52V163H121',1,gray)}{label(52,115,'0.10 m')}
    {hatch(384,65,11,89)}{path('M165 104H278 M278 84V124 M256 77H316V131H256 M316 104H384',2)}
    {label(293,58,'30 N·s/m')}{arrow(268,192,361,192,gray,true)}{label(371,182,'+x',gray)}
    {label(215,48,'Yoke')}{path('M190 44H165',1,gray)}
  </>),
} satisfies Record<number,Drawing>
