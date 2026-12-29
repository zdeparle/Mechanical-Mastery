import {drawing, ink, paper, red, gray, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("An unloaded filter output",
    "A series resistance lies between the upper input and output terminals. A 0.10 μF capacitor returns from the output to the lower common line. There is no load. The target corner is 500 Hz.", 183, <>
    {path('M60 48H351M60 143H351 M236 48V143',1.6,ink)}
    {rect(116,39,50,18)}
    {label(141,30,"R",ink,'middle')}{rect(220,92,32,8,paper,paper)}
    {path('M218 92h36m-36 8h36',2.4,ink)}
    {label(209,102,"0.10 μF",ink,'end')}
    {circle(60,48,4,paper,ink)}{circle(351,48,4,paper,ink)}{circle(60,143,4,paper,ink)}{circle(351,143,4,paper,ink)}{circle(236,48,3.1,ink,ink)}{circle(236,143,3.1,ink,ink)}
    {label(60,101,'Input',red)}{label(351,101,'Output',red)}{label(210,168,'Target 500 Hz',gray)}
  </>),
  'example-3': drawing("The finite input of a data logger",
    "A 10 kΩ series resistor feeds the output node. The 100 nF capacitor and the 10 kΩ logger input share both the output node and ground.", 200, <>
    {path('M47 48H308V158H205V48',1.6,ink)}{circle(47,48,4,paper,ink)}
    {rect(101,39,50,18)}
    {label(126,30,"10 kΩ",ink,'middle')}{rect(189,99,32,8,paper,paper)}
    {path('M187 99h36m-36 8h36',2.4,ink)}
    {label(178,109,"100 nF",ink,'end')}{rect(299,78,18,50)}
    {label(328,108,"10 kΩ",ink,'start')}
    {circle(205,48,3.1,ink,ink)}{circle(205,158,3.1,ink,ink)}{path('M205 158v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {label(47,29,'In',red)}{label(205,29,'Out',red)}{label(337,29,'Logger')}
    {path('M271 64H390V141H271Z',1,gray,'none','5 4')}
  </>),
} satisfies Figures
