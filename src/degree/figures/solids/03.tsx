import {drawing,label,path,rect,span,axis,arrow,hatch,circle,paper,ink,gray,wash,red,motion,type Figures} from '../Ink'

export default {
  'example-2':drawing('The thickness stays constant',
    'In plan the two sides of a 500 mm strip diverge linearly. The right end is twice as wide as the left. The area increases from 50 to 100 square millimeters. A 10 kN force pulls outward at each end. Width is exaggerated.',218,<>
    {path('M80 77L340 47V167L80 137Z',1.8,ink,wash)}
    {axis(46,107,375,107)}
    {arrow(79,107,19,107)}{arrow(341,107,401,107)}
    {label(41,91,'10 kN',red)}{label(377,91,'10 kN',red)}
    {label(82,46,'50 mm²')}{label(338,30,'100 mm²')}
    {path('M80 55V71M80 146V176',1,gray)}
    {span(80,340,201,172,'500 mm')}
    {label(210,133,'Width NTS',gray)}
  </>),
  'example-3':drawing('Out to a crosshead and back to a probe',
    'Rod A runs 800 mm right from a fixed wall to a translating crosshead. Rod B returns 400 mm left from the same crosshead. The free probe at its left end is pulled right with 2.00 kN. An ideal guide prevents crosshead rotation.',282,<>
    {hatch(33,49,17,82)}
    {rect(50,78,304,17,wash,ink)}
    {rect(202,184,152,17,wash,ink)}
    {rect(354,62,27,157,wash,ink,3)}
    {hatch(332,45,72,10)}
    {hatch(332,226,72,10)}
    {circle(367,58.5,3.5)}{circle(367,222.5,3.5)}
    {rect(189,175,13,35,paper,ink,1)}
    {arrow(81,192,188,192)}{label(123,177,'2.00 kN',red)}
    {label(199,124,'A · 20 MN')}
    {label(277,163,'B · 10 MN')}
    {label(101,236,'Probe')}{path('M132 230H161L190 208',1,gray)}
    {span(50,354,32,42,'800 mm')}
    {span(202,354,263,239,'400 mm')}
    {path('M202 213V239',1,gray)}
  </>),
  'problem-4':drawing('Travel available at the stop',
    'The left end is fixed. On the right there is a 0.200 mm clearance to a rigid stop. A separate lower scale marks where the right face would be for an unrestrained thermal extension of 0.280 mm. The small motions are enlarged.',226,<>
    {hatch(32,50,17,73)}
    {rect(49,79,187,24,wash,ink)}
    {hatch(336,50,17,73)}
    {span(236,336,38,69,'0.200 mm')}
    {label(142,64,'50 kN/mm')}
    {axis(236,106,236,182)}
    {path('M49 161H236',1,gray)}{arrow(236,161,376,161,motion)}
    {label(309,146,'0.280 mm',motion)}
    {label(119,153,'If free',gray)}
    {label(212,209,'Clearance enlarged',gray)}
  </>)
} satisfies Figures
