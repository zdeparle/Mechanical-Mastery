import {drawing,arrow,circle,coil,hatch,label,path,rect,span,support,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Gauge and remaining load path",
    "The 160 mm gauge with area 40 mm² is in series with an unknown stiffness. The grip separation increases by 0.16 mm over the entire assembly at an axial load of 2 kN.",199,<>
    {rect(63,61,14,59)}{rect(343,61,14,59)}
    {path('M77 71H90Q98 71 102 80H212Q216 71 224 71H237V110H224Q216 110 212 101H102Q98 110 90 110H77Z',1.5,ink,wash)}
    {coil(237,90,343,6)}
    {arrow(61,90,12,90)}{arrow(359,90,408,90)}
    {label(31,73,'2 kN',red)}{label(389,73,'2 kN',red)}
    {label(157,96,'40 mm²')}{label(290,69,'k')}
    {span(102,212,44,76,'160 mm')}
    {path('M69 124V142H350V124',1,gray)}
    {label(210,166,'Grip extension 0.16 mm',motion)}
    {label(210,190,'Series model',gray,'middle',14)}
  </>),
  4:drawing("Heating with moving supports",
    "The bar begins at length 400 mm between prescribed supports. Their spacing increases by 0.1 mm. The material would undergo a positive free thermal strain of 600 microstrain.",173,<>
    {hatch(39,65,12,65)}{hatch(369,65,12,65)}
    {rect(51,82,318,31)}
    {label(210,102,'A = 60 mm² · E = 120 GPa')}
    {arrow(116,32,49,32,motion,true)}{arrow(304,32,371,32,motion,true)}
    {label(210,37,'Spacing +0.1 mm',motion)}
    {label(210,70,'Free strain 600 με',inside,'middle',15)}
    {span(51,369,157,133,'400 mm')}
  </>),
  6:drawing("Slopes at two pins",
    "A 2 m beam element between two pins carries 1.8 kN/m downward. The left and right rotations are −0.0015 and +0.0015 rad, with counterclockwise positive. Only the undeformed beam is shown.",213,<>
    {rect(46,96,328,16)}
    {support(46,104)}{support(374,104)}
    {path('M46 40H374',1.5,red)}
    {Array.from({length:9},(_,i)=><g key={i}>{arrow(46+41*i,40,46+41*i,92,red,false,1.6)}</g>)}
    {label(210,26,'1.8 kN/m',red)}
    {label(103,153,'−0.0015 rad',motion)}{label(317,153,'+0.0015 rad',motion)}
    {span(46,374,198,162,'2 m')}
  </>),
  10:drawing("Tapered axial loading on three nodes",
    "A quadratic line element is 1.2 m long with a node at each end and one at the midpoint. Rightward loading falls linearly from 800 N/m to zero. Its intensity is plotted above the element.",203,<>
    {arrow(61,111,61,10,ink,true,1.4)}{arrow(61,111,398,111,ink,true,1.4)}
    {label(73,20,'q in N/m',ink,'start',14)}
    {path('M61 40L359 111',2.1,red)}{label(48,45,'800',red,'end')}
    {path('M61 114V133 M210 75.5V133 M359 114V133',1,gray,'none','4 4')}
    {rect(61,134,298,13)}
    {[61,210,359].map(x=><g key={x}>{circle(x,140.5,5)}</g>)}
    {arrow(285,40,367,40,red)}{label(325,27,'+x',red)}
    {span(61,359,184,152,'1.2 m')}
  </>),
  11:drawing("Two bars at a free joint",
    "Two supported bars meet at one free joint under 4 kN upward. Their unit directions toward the joint are (1, 0) and (0.6, 0.8). Each has axial stiffness 10 kN/mm. The lengths are schematic.",224,<>
    {path('M66 79H263L176 195',9,ink)}
    {path('M66 79H263L176 195',6,wash)}
    <g transform="translate(66 79) rotate(90)">{support(0,0)}</g>
    {support(176,195)}{circle(263,79,6)}
    {arrow(263,69,263,12)}{label(277,30,'4 kN',red,'start')}
    {label(150,64,'(1, 0)')}
    {path('M225 130L259 153H278',1,gray)}
    {label(285,158,'(0.6, 0.8)',ink,'start')}
    {arrow(289,83,373,83,ink,true,1.45)}{label(381,88,'+x',ink,'start')}
    {label(323,207,'Lengths schematic',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
