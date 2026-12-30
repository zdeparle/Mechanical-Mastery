import {drawing,axis,circle,label,path,rect,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Arc error at the mask feature",
    "A mask feature lies on a circle of radius 150 mm. The drawing magnifies the offset from a commanded mark to a possible displaced position. The permitted arc length is at most 0.75 mm.",216,<>
    {path('M100 176H305 M100 176L280.4 78.6',1.6)}
    {circle(100,176,5)}{label(90,153,'Center',ink,'end')}
    {circle(305,176,4)}{circle(280.4,78.6,4,inside,inside)}
    {path('M305 171A205 205 0 0 0 282.6 83',2.7,inside)}
    {path('M174 176A74 74 0 0 0 165.1 140.8',1.3,gray)}
    {label(196,156,'θ ?')}
    {label(198,199,'150 mm')}{label(317,181,'Mark',ink,'start')}
    {label(256,53,'Arc ≤0.75 mm',inside)}
    {path('M261 59L292 110',1,inside)}
    {label(327,132,'Error',gray,'start',14)}
    {label(325,153,'enlarged',gray,'start',14)}
  </>),
  4:drawing("Encoder before the carousel reducer",
    "A motor encoder produces 500 complete quadrature cycles per motor turn. A reduction of eight motor turns per output turn drives the carousel, which runs at 18 rpm. All four edges are counted.",179,<>
    {rect(34,79,297,13)}
    {rect(28,60,81,51,wash,ink,4)}{label(68,91,'Motor')}
    {rect(136,57,15,57)}
    {rect(187,61,67,48,wash,ink,3)}{label(220,90,'8 to 1',ink,'middle',14)}
    {circle(334,86,52,wash)}{circle(334,86,9)}
    {axis(269,86,402,86)}{axis(334,31,334,140)}
    {label(334,23,'18 rpm',motion)}
    {label(144,25,'500 cycles/turn',inside)}
    {path('M143 32V56M143 115V134H83',1,inside)}
    {label(106,154,'Encoder',inside)}{label(334,161,'Carousel')}
  </>),
  5:drawing("Panel and overlapping views",
    "The exhibit spans 270 degrees. In a separate detail two adjoining cassettes each cover 46 degrees and overlap by 6 degrees. The number and placement of subsequent cassettes are not shown.",230,<>
    {path('M17 112A76 76 0 1 1 93 188L93 174A62 62 0 1 0 31 112Z',1.6,ink,wash)}
    {path('M17 112H93V188',1,gray,'none','5 4')}
    {circle(93,112,3,ink)}
    {label(95,94,'270°')}
    {label(90,215,'Panel',gray)}
    {path('M189 17V212',1,gray,'none','3 4')}
    <g transform="translate(302 177)">
      {[-43,-3,3,43].map(a=><g key={a} transform={`rotate(${a})`}>{path('M0 0V-139',1,gray,'none','4 3')}</g>)}
      {path('M-89.35 -95.81A131 131 0 0 1 6.86 -130.82',4,inside)}
      {path('M-5.76 -109.85A110 110 0 0 1 75.02 -80.45',4,red)}
      {circle(0,0,2,ink)}
    </g>
    {label(265,89,'46°',inside)}{label(339,116,'46°',red)}
    {label(303,28,'6° overlap')}
    {label(307,215,'Two views',gray)}
  </>),
} satisfies Record<number,Drawing>
