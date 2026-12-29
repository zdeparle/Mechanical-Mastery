import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Two measurements at the same port",
    "Current is referenced out of the upper terminal. The first test delivers 1 mA at 4.8 V. The second delivers 4 mA at 4.2 V. The requested third point is at 2 mA.", 185, <>
    {rect(15,38,92,106,wash,ink,5)}
    {label(61,96,'Source')}
    {path('M107 57H202M107 125H202',1.6,ink)}{circle(202,57,4,paper,ink)}{circle(202,125,4,paper,ink)}
    {arrow(122,57,179,57,red)}
    {label(150,41,'I',red)}{label(202,43,'+',red)}{label(202,149,'−',red)}
    {label(265,38,'I',red)}{label(365,38,'V',red)}
    {path('M234 48H401M234 120H401',1,gray)}
    {label(265,72,'1 mA')}{label(365,72,'4.8 V')}
    {label(265,102,'4 mA')}{label(365,102,'4.2 V')}
    {label(265,147,'2 mA')}{label(365,147,'?',red)}
  </>),
  'example-3': drawing("Alternative input resistances",
    "An ideal 6 V source and series 3 kΩ resistance drive one input at a time. The alternatives across the same two terminals are 3 kΩ and 297 kΩ.", 187, <>
    {path('M69 153V49H252V153H69',1.6,ink)}
    {circle(69,101,22)}
    {path('M64 93h10m-5 -5v10m-5 12h10',2,red)}
    {label(145,106,"6 V",ink,'middle')}{rect(120,40,50,18)}
    {label(145,31,"3 kΩ",ink,'middle')}
    {path('M225 8H27V171H225Z',1,gray,'none','6 4')}
    {circle(225,49,4,paper,ink)}{circle(225,153,4,paper,ink)}{rect(243,76,18,50)}
    {label(333,80,"Load",ink,'middle')}
    {label(333,46,'One input')}{label(333,108,'3 kΩ or')}{label(333,133,'297 kΩ')}
  </>),
  'problem-2': drawing("Open port on a Norton source",
    "An 8 mA current source points from ground to the upper output terminal. A 600 Ω resistor connects those same two nodes. The output terminals at right are open.", 187, <>
    {path('M341 37H93V150H341 M208 37V150',1.6,ink)}
    {circle(93,94,22)}
    {arrow(93,106,93,82,red)}
    {label(61,99,"8 mA",ink,'end')}{rect(199,69,18,50)}
    {label(228,99,"600 Ω",ink,'start')}
    {circle(208,37,3.1,ink,ink)}{circle(208,150,3.1,ink,ink)}{path('M208 150v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}{circle(341,37,4,paper,ink)}{circle(341,150,4,paper,ink)}
    {label(365,43,'+',red)}{label(365,156,'−',red)}{label(365,99,'V',red)}
  </>),
} satisfies Figures
