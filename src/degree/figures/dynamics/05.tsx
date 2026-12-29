import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("An oblique impact at first contact",
    "The centers of A and B lie on one horizontal line, positive x pointing from A to B. The incoming velocity of A points up and right with components (5, 2) m/s. B approaches up and left at (−1, 1) m/s. The restitution coefficient is 0.50.", 222, <>
    {axis(24,128,394,128)}
    {circle(168,128,36,wash)}{circle(246,128,42,paper)}
    {axis(204,72,204,188)}{circle(204,128,3,red,red)}
    {circle(168,128,2,ink)}{circle(246,128,2,ink)}{label(168,116,'A')}{label(246,116,'B')}
    {label(168,151,'2 kg')}{label(246,151,'3 kg')}
    {arrow(35,90,145,46,motion)}{label(93,31,'(5, 2) m/s',motion)}
    {arrow(324,75,302,53,motion)}{label(320,37,'(−1, 1) m/s',motion)}
    {arrow(346,128,386,128,gray,true,1.5)}{label(369,112,'+x',gray)}
    {label(204,207,'e = 0.50',red)}
  </>),
  'example-3': drawing("Pellet flow in two reference frames",
    "A sorting cart travels right at 3 m/s. Stationary pellets enter at its right end. A stream leaves backward at 5 m/s relative to the moving cart. Both streams carry 4 kg/s.", 220, <>
    {path('M19 167H395 M19 175H395',1.5)}
    {circle(152,155,12,wash)}{circle(273,155,12,wash)}
    {circle(152,155,4)}{circle(273,155,4)}
    {path('M113 144V88H168V65H278L298 109L317 130H338L328 144Z',1.7,ink,wash)}
    {path('M119 126H275L320 139',1,gray)}
    {rect(175,79,85,34,paper,ink,3)}
    {label(218,102,'Cart')}
    {path('M112 99H88V114H112Z',1.7,ink,paper)}
    {arrow(159,40,269,40,motion)}{label(214,28,'3 m/s',motion)}
    {arrow(82,106,15,106,motion)}{label(65,91,'4 kg/s',motion)}
    {label(107,204,'5 m/s relative to cart',motion)}
    {path('M46 114V185H97',1,gray)}
    <g>{[329,341,353,365,377,389].map((x,i)=><g key={i}>{circle(x,161,5,wash)}{i>0&&i<5&&circle(x+6,151,5,wash)}</g>)}</g>
    {label(358,93,'Stationary',gray,'middle',15)}{label(358,116,'4 kg/s')}
    {path('M359 123V144',1,gray)}{circle(103,106,3,red,red)}{circle(329,137,3,red,red)}
  </>),
  'problem-1': drawing("Contact force record",
    "The pulse rises along a straight line from zero to 1500 N over the first 2 ms. A second straight segment returns it to zero over the following 4 ms. The force direction stays fixed.", 210, <>
    {path('M73 20V163H396',1.6)}{path('M73 52H175V163',1,gray,'none','4 4')}
    {path('M73 163L175 52L379 163',2.6,red)}
    {label(69,20,'F (N)',ink,'end',15)}{label(62,58,'1500',gray,'end',15)}
    {path('M73 163V169 M175 163V169 M379 163V169',1.5)}
    {label(73,189,'0')}{label(175,189,'2')}{label(325,190,'t (ms)',gray)}
    {path('M175 40V20M379 148V20M175 31H379',1,gray)}
    {path('M184 28L175 31L184 34Z M370 28L379 31L370 34Z',1,gray,gray)}
    {label(277,24,'4 ms',gray)}
  </>),
} satisfies Figures
