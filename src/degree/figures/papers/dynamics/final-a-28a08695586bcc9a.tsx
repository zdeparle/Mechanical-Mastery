import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

export default {
  1:drawing("Line mass and pivot",
    "The 1.20 m instrument arm runs from the light end at x = 0 to the tip. The pivot is perpendicular to the arm at x = 0.30 m. A plot above the line shows increasing mass per unit length.", 220, <>
    {path('M54 16V113H374',1.2,gray)}{path('M54 91L366 25V113H54Z',1.5,inside,wash)}
    {label(73,39,'λ(x)',inside,'start')}{label(387,119,'x',gray)}
    {path('M54 142H366',6)}{circle(132,142,10,paper,red,2)}{circle(132,142,2.4,red,red)}
    {axis(132,98,132,162)}{label(150,133,'Pivot',red,'start')}
    {span(54,132,179,151,'0.30 m')}{label(49,130,'Light end')}{label(364,167,'Tip')}
    {span(54,366,206,186,'1.20 m')}
  </>),
  3:drawing("Motor and axle loads",
    "A level floor supports the cylinder. The 18 N applied force acts to the right through its axle. A 1.20 N·m motor couple acts clockwise. No contact force is drawn.", 235, <>
    {hatch(25,206,365,11)}
    {circle(187,123,83,wash,ink,2)}{hub(187,123,17)}{axis(63,123,377,123)}
    {arrow(187,123,367,123)}{label(332,108,'18 N',red)}
    {path('M190 19A104 104 0 0 1 277 71',1.9,red)}{arrow(277,71,283,84)}
    {label(287,33,'1.20 N·m',red,'start')}{path('M187 123L128 182',1.1,gray)}
    {label(104,167,'0.20 m',ink,'end')}{label(185,69,'6 kg')}
  </>),
  4:drawing("Torque records during braking",
    "The drive stays at +1.5 N·m from 0 to 0.40 s. The brake starts and ends at zero, reaching −12 N·m at the midpoint. Both records use the same torque scale.", 224, <>
    {path('M76 19V181M76 59H387',1.3,ink)}
    {path('M76 59L222 167L368 59',2.5,red)}{path('M76 45.5H368',2.1,green,'none','7 3')}
    {path('M76 167H222V59 M368 59V176',1,gray,'none','3 4')}
    {label(52,49,'+1.5',green)}{label(58,72,'0')}{label(48,172,'−12',red)}
    {label(77,198,'0')}{label(222,198,'0.20')}{label(368,198,'0.40')}
    {label(357,27,'Drive',green)}{label(292,166,'Brake',red)}{label(61,20,'N·m',ink,'end')}
    {label(395,199,'s',gray)}
  </>),
  6:drawing("Two rotation axes",
    "The rotor symmetry axis is horizontal along +x. The vertical precession axis is +z. Positive y points into the page. Spin at 8 rad/s increases while the precession rate stays at 0.50 rad/s.", 235, <>
    {rect(66,104,282,18,wash,ink,4)}
    {path('M174 54Q196 45 228 54C260 64 260 162 228 172Q201 181 174 172Z',1.6,ink,wash)}
    <ellipse cx="174" cy="113" rx="21" ry="59" fill={paper} stroke={ink} strokeWidth={1.6}/>
    {rect(70,104,104,18,wash,ink,4)}
    {axis(23,113,388,113)}{axis(202,209,202,15)}
    {arrow(202,113,382,113,motion)}{arrow(202,113,202,15,motion)}
    {label(390,98,'+x',motion)}{label(221,21,'+z',motion)}
    {label(307,94,'8 rad/s',motion)}{label(178,28,'0.50 rad/s',motion,'end')}
    {circle(202,113,5,paper,ink)}{label(216,136,'G')}
    {circle(67,191,9,paper,gray)}{path('M61 185L73 197M61 197L73 185',1.5,gray)}{label(84,197,'+y into page',gray,'start')}
    {label(317,196,'Axes · NTS',gray)}
  </>),
  13:drawing("Particle contact and approach",
    "At contact the normal from 1 to 2 points up and right along (0.6, 0.8). To the right, the two velocity vectors from a common origin have components (5, 4) and (1, 2) m/s. Each sketch has x right and y up.", 229, <>
    {circle(68,157,34,wash)}{circle(110,101,36,wash)}
    {path('M42 95L137 166',1.2,gray,'none','3 3')}
    {arrow(68,157,157,38,green,true)}{label(111,26,'n = (0.6, 0.8)',green)}
    {label(49,161,'1')}{label(129,105,'2')}
    {axis(228,181,400,181)}{axis(249,201,249,28)}
    {arrow(249,181,384,73,motion)}{arrow(249,181,276,127,motion)}
    {label(352,60,'1  (5, 4)',motion)}{label(306,116,'2  (1, 2)',motion)}
    {label(332,211,'Velocity, m/s')}{label(94,213,'Contact · NTS',gray)}
  </>),
  14:drawing("Mass center off the shaft",
    "The rotor turns about fixed O. Its mass center G lies 0.20 m to the right and 0.10 m above O. Its angular velocity is counterclockwise and angular acceleration clockwise.", 217, <>
    {path('M94 80Q99 19 214 25Q339 27 313 120Q271 169 129 162Q74 163 94 80Z',1.5,ink,wash)}
    {axis(36,140,381,140)}{axis(128,25,128,189)}
    {hub(128,140,16)}{circle(248,80,5)}{path('M128 140L248 80',1,gray,'none','5 4')}
    {label(161,154,'O')}{label(239,65,'G')}
    {span(128,248,201,167,'0.20 m')}
    {path('M254 80H361M356 80V140',1,gray)}{label(357,116,'0.10 m')}
    {path('M128 83A57 57 0 0 0 71 140',1.8,motion,'none','5 4')}{arrow(72,128,71,142,motion)}
    {label(63,63,'5 rad/s',motion)}{label(62,185,'−6 rad/s²',motion)}
  </>),
  16:drawing("Plan view of a plate impact",
    "In the table plane a 4 N·s impulse points along positive y at a point 0.20 m left of G. The initial translation points right and the initial spin is counterclockwise.", 235, <>
    {rect(77,96,239,83,wash,ink,13)}
    {axis(31,139,391,139)}{circle(211,139,5)}{circle(116,139,4,red,red)}
    {arrow(116,139,116,23)}{label(98,47,'4 N·s',red,'end')}
    {arrow(211,139,387,139,motion)}{label(349,81,'(2, 0) m/s',motion)}
    {path('M263 123A54 54 0 0 0 175 99',1.8,motion,'none','6 4')}{arrow(175,99,166,109,motion)}
    {label(231,67,'3 rad/s',motion)}{label(211,161,'G')}
    {span(116,211,218,168,'0.20 m')}{label(334,207,'Plan · NTS',gray)}
  </>),
  17:drawing("Bar with guided end B",
    "B lies 0.50 m right and 0.25 m above A in a horizontal guide. A accelerates up and left at (−2, 3) m/s². The bar’s angular velocity is clockwise.", 224, <>
    {path('M205 55H400 M205 81H400',1.6,ink)}
    {rect(254,55,56,26,wash,ink,3)}{axis(180,68,406,68)}
    {path('M102 158L282 68',15)}{path('M102 158L282 68',11,wash)}
    {circle(102,158,5)}{circle(282,68,5)}{label(82,168,'A')}{label(282,42,'B')}
    {arrow(102,158,40,65,green,true)}{label(84,33,'(−2, 3) m/s²',green)}
    {path('M95 85A65 65 0 0 1 178 98',1.8,motion,'none','6 4')}{arrow(178,98,187,110,motion)}
    {label(145,66,'−4 rad/s',motion)}
    {path('M314 68H363V158H110',1,gray)}{label(360,118,'0.25 m')}
    {span(102,282,208,163,'0.50 m')}
  </>),
  19:drawing("Force in the plane of axes 2 and 3",
    "Right-handed body axes 2 and 3 point right and up. Axis 1 points out of the page. A 40 N force acts in direction 2 at an offset of 0.20 m along axis 3.", 214, <>
    {axis(45,164,394,164)}{axis(139,188,139,12)}
    {circle(139,164,10,paper,ink)}{circle(139,164,3,ink)}
    {circle(139,56,4,red,red)}{arrow(139,56,346,56)}
    {label(247,42,'40 N',red)}
    {path('M126 56H54V164',1,gray)}{label(56,117,'0.20 m')}
    {label(158,24,'3')}{label(397,155,'2')}{label(250,189,'Axis 1 out of page',gray)}
  </>),
} satisfies Record<number,Drawing>
