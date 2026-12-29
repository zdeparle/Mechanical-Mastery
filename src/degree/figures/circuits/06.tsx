import {drawing, ink, paper, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Where the discharged capacitor connects",
    "A 12 V source and 6 kΩ resistor feed a common node. The 3 kΩ resistor and 1 μF capacitor run from that node to ground. Capacitor voltage starts at zero.", 196, <>
    {path('M87 158V51H317V158H87 M208 51V158',1.6,ink)}
    {circle(87,105,22)}
    {path('M82 97h10m-5 -5v10m-5 12h10',2,red)}
    {label(55,110,"12 V",ink,'end')}{rect(120,42,50,18)}
    {label(145,33,"6 kΩ",ink,'middle')}
    {rect(199,80,18,50)}
    {label(188,110,"3 kΩ",ink,'end')}{rect(301,101,32,8,paper,paper)}
    {path('M299 101h36m-36 8h36',2.4,ink)}
    {label(344,111,"1 μF",ink,'start')}
    {circle(208,51,3.1,ink,ink)}{circle(208,158,3.1,ink,ink)}{path('M208 158v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {label(317,32,'Starts at 0 V',red)}
    {label(282,88,'+',red)}{label(282,133,'−',red)}
  </>),
  'example-2': drawing("A closed path after switching",
    "The source-free loop has a 30 mH winding and 6 Ω resistor in series. The reference arrow marks the initial 2 A clockwise current.", 168, <>
    {path('M68 136V47H327V136H68',1.6,ink)}
    {rect(175,41,52,12,paper,paper)}
    {path('M173 47a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0',1.9,ink)}
    {label(201,24,"30 mH",ink,'middle')}{rect(318,68,18,50)}
    {label(347,98,"6 Ω",ink,'start')}
    {arrow(68,119,68,67,red)}{label(92,102,'2 A at t = 0',red,'start')}
    {circle(68,47,3.1,ink,ink)}{circle(68,136,3.1,ink,ink)}
  </>),
  'assignment': drawing("One sampling capacitor for two channels",
    "The selector connects one sensor at a time to a 50 nF capacitor through a 1.0 kΩ switch. Source resistance is 1.0 kΩ for A and 9.0 kΩ for B. Each channel gets 1.0 ms.", 215, <>
    {path('M46 54H167L214 96H329V154 M46 139H167',1.6,ink)}
    {circle(46,54,4,paper,ink)}{circle(46,139,4,paper,ink)}{circle(167,54,4,paper,ink)}{circle(167,139,4,paper,ink)}{circle(214,96,4,paper,ink)}
    {rect(82,45,50,18)}
    {label(107,36,"1.0 kΩ",ink,'middle')}{rect(82,130,50,18)}
    {label(107,121,"9.0 kΩ",ink,'middle')}{rect(241,87,50,18)}
    {label(266,78,"1.0 kΩ",ink,'middle')}
    {rect(313,124,32,8,paper,paper)}
    {path('M311 124h36m-36 8h36',2.4,ink)}
    {label(356,134,"50 nF",ink,'start')}{path('M329 154v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {label(21,59,'A')}{label(21,144,'B')}{label(266,54,'Switch')}
    {label(172,184,'1.0 ms per channel',gray)}
  </>),
} satisfies Figures
