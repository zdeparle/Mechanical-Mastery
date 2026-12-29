import {drawing, gray, ink, paper, wash, red, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Anode and grounded cathode",
    "A 0.40 V source reaches the anode through 200 Ω. The diode points down toward a cathode bar connected to ground. The stated forward drop is 0.65 V.", 193, <>
    {path('M108 153V43H257V153H108',1.6,ink)}
    {circle(108,98,22)}
    {path('M103 90h10m-5 -5v10m-5 12h10',2,red)}
    {label(76,103,"0.40 V",ink,'end')}{rect(157,34,50,18)}
    {label(182,25,"200 Ω",ink,'middle')}{path('M257 153v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {path('M242 85H272L257 111Z',1.8,ink,wash)}
    {path('M242 111H272',2.6)}
    {label(288,80,'Anode',red,'start')}{label(288,132,'Cathode',red,'start')}
    {label(190,96,'Forward',gray)}{label(190,119,'0.65 V')}
  </>),
  'example-3': drawing("Winding resistance and an opposing clamp",
    "A 30 mH winding and 4 Ω series resistor form a loop with the 2 V clamp. The initial 1.5 A reference enters the positive end of the opposing clamp. This model lasts only through discharge.", 178, <>
    {path('M78 137V51H308V137H78',1.6,ink)}
    {rect(103,45,52,12,paper,paper)}
    {path('M101 51a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0',1.9,ink)}
    {label(129,28,"30 mH",ink,'middle')}{rect(203,42,50,18)}
    {label(228,33,"4 Ω",ink,'middle')}
    {rect(285,70,46,49,wash,ink,3)}
    {path('M303 84h10m-5 -5v10m-5 15h10',1.8,red)}
    {label(346,102,'2 V',ink,'start')}{label(308,164,'Clamp')}
    {arrow(78,125,78,64,red)}{label(98,103,'1.5 A',red,'start')}
  </>),
  'problem-3': drawing("Return switch before opening",
    "The positive DC rail feeds the winding. The diode is in parallel with the winding, its cathode at the positive rail and its anode at the return switch. The switch is shown closed before opening.", 220, <>
    {path('M77 185V31H302V129H203V185H77 M203 31V129',1.6,ink)}
    {circle(77,108,22)}
    {path('M72 100h10m-5 -5v10m-5 12h10',2,red)}
    {label(45,113,"DC",ink,'end')}
    {rect(196,54,14,52,paper,paper)}
    {path('M203 52a7 7 0 0 1 0 14a7 7 0 0 1 0 14a7 7 0 0 1 0 14a7 7 0 0 1 0 14',1.9,ink)}
    {label(182,86,"Coil",ink,'end')}
    {path('M287 94H317L302 68Z',1.8,ink,wash)}{path('M287 68H317',2.6)}
    {circle(203,31,3.1,ink,ink)}{circle(203,129,3.1,ink,ink)}
    {circle(203,142,4,paper,ink)}{circle(203,174,4,paper,ink)}
    {path('M203 146V170',2.6,red)}
    {label(342,87,'Diode',ink,'start')}{label(226,163,'Switch',red,'start')}
    {path('M77 185v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
  </>),
} satisfies Figures
