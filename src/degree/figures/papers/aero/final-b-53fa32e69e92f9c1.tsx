import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Flush strip and plate edges",
    "Flow runs left to right from x = 0 to x = L over one face. The flush strip extends across the width from x = 0.16L to x = 0.49L. Its boundaries are given in streamwise distance.",167,<>
    {rect(68,48,300,77)}
    {rect(116,48,99,77,paper,inside)}
    {path('M116 47V126 M215 47V126',2.1,inside)}
    {label(165.5,92,'Strip',inside)}
    {[61,87,113].map(y=><g key={y}>{arrow(13,y,56,y,motion,true)}</g>)}
    {label(116,34,'0.16L',inside)}{label(215,34,'0.49L',inside)}
    {label(68,149,'0')}{label(368,149,'L')}{label(310,149,'x',gray)}
  </>),
  2:drawing("Boundary-layer profile at one station",
    "Horizontal distance is the velocity ratio u/Uₑ. Height y runs from the wall to δ = 6 mm. Inside the layer the profile is 2η minus η squared. Above it the ratio is 1.",226,<>
    {hatch(59,187,294,11)}
    {arrow(65,187,65,11,ink,true,1.5)}
    {path('M65 187H363',1.4)}
    {path('M65 55H290 M290 55V187',1,gray,'none','4 4')}
    {path('M65 187Q290 121 290 55V11',2.3,inside)}
    {label(79,25,'y',ink,'start')}
    {label(55,60,'6 mm',ink,'end')}
    {label(65,218,'0')}{label(290,218,'1')}
    {label(371,191,'u/Uₑ',ink,'start')}
    {label(339,47,'Outer',gray,'middle',14)}
  </>),
  3:drawing("Balance moment reference on the chord",
    "The leading edge has chord coordinate h = 0. The measured balance moment refers to h = 0.25. The total chord is 0.40 m. The curved arrow marks positive nose-up sense.",197,<>
    {path('M63 104C64 75 134 64 226 83L375 104Q133 118 75 111Q64 110 63 104Z',1.5,ink,wash)}
    {axis(52,104,390,104)}
    {circle(63,104,5)}{circle(141,104,5,inside,inside)}
    {path('M141 99V52',1,inside)}
    {label(141,40,'h = 0.25',inside)}
    {label(47,137,'LE')}
    {path('M31 116A34 34 0 0 1 63 70',1.8,red)}
    {arrow(54,71,63,70,red,true)}
    {label(34,53,'+M',red)}
    {arrow(248,58,337,58,gray,true,1.4)}{label(292,44,'h aft',gray,'middle',15)}
    {span(63,375,176,143,'0.40 m')}
  </>),
  4:drawing("Two wake survey bands",
    "One uniform band is 30 mm wide at 20 m/s and another is 50 mm wide at 23 m/s. Separate sketches compare widths without assuming the bands are adjacent. Upstream speed is 25 m/s.",188,<>
    {label(209,26,'Upstream 25 m/s',motion)}
    {path('M207 46V154',1,gray,'none','4 4')}
    {rect(73,72,114,48,paper,ink)}
    {rect(269,56,133,80,paper,ink)}
    {[71,96,121].map(y=><g key={y}>{arrow(279,y,390,y,motion,true)}</g>)}
    {[85,107].map(y=><g key={y}>{arrow(82,y,178.52,y,motion,true)}</g>)}
    {label(65,101,'30 mm',ink,'end',15)}{label(261,101,'50 mm',ink,'end',15)}
    {label(130,148,'20 m/s')}{label(336,158,'23 m/s')}
    {label(210,182,'Bands shown separately',gray,'middle',14)}
  </>),
  12:drawing("One plate face with prescribed transition",
    "The plate measures 1.0 m by 0.50 m. The given transition lies one quarter of the streamwise length from the leading edge. Only the modeled face is shown.",215,<>
    {rect(83,39,270,135)}
    {path('M150.5 39V174',2.1,inside,'none','7 3')}
    {label(151,25,'s = 0.25',inside)}
    {[60,104,148].map(y=><g key={y}>{arrow(16,y,68,y,motion,true)}</g>)}
    {span(83,353,203,177,'1.0 m')}
    {path('M356 39H388M356 174H388M381 39V174 M378 47L381 39L384 47 M378 166L381 174L384 166',1,gray)}
    <g transform="translate(399 106.5) rotate(-90)">{label(0,0,'0.50 m')}</g>
    {label(246,110,'Exposed face')}
  </>),
  13:drawing("Once around the excluded body",
    "A circular loop passes through the fluid annulus and winds once around the excluded center. The arrow indicates positive traversal. The sign of K is unspecified.",200,<>
    {circle(199,100,91,paper,gray)}
    {circle(199,100,35,wash,ink)}
    {circle(199,100,65,'none',inside,1.8)}
    {path('M195 35A65 65 0 0 0 166 44',2,inside)}
    {arrow(185,36.5,175,39.5,inside,true)}
    {circle(199,100,3,ink,ink)}
    {path('M132 51H104L91 43 M213 100H312',1,gray)}
    {label(91,36,'Fluid',gray,'end')}
    {label(320,106,'Body',ink,'start')}
    {path('M247 55L298 39H315',1,inside)}
    {label(320,44,'Loop',inside,'start')}
  </>),
  17:drawing("Tunnel flow and section incidence",
    "The wing chord descends by 6 degrees toward the trailing edge. Freestream points downstream at 30 m/s. The separate 1.8 m/s downwash arrow points vertically down. Velocity lengths are schematic.",182,<>
    <g transform="translate(53 96) rotate(6)">
      {path('M0 0C3 -32 87 -40 181 -20L315 0Q137 4 71 11Q0 17 0 0Z',1.6,ink,wash)}
      {axis(-8,0,330,0)}
    </g>
    {path('M53 96H399 M335 96A282 282 0 0 1 333.46 125.48',1,gray,'none','4 3')}
    {label(356,113,'6°')}
    {arrow(25,40,166,40,motion,true)}{label(95,25,'30 m/s',motion)}
    {arrow(268,14,268,77,motion,true)}
    {label(278,43,'1.8 m/s',motion,'start')}
    {label(42,99,'LE',ink,'end')}{label(372,151,'TE')}
    {label(189,169,'Velocity arrows schematic',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
