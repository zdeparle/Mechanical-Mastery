import {drawing, ink, paper, red, gray, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Series network with a capacitor output",
    "The applied voltage drives a 100 Ω resistor, a 10 mH winding and a 1 μF capacitor in series. The two voltage sense points on the right lie across the capacitor.", 190, <>
    {path('M362 51H56V148H362M262 51V148',1.6,ink)}
    {rect(89,42,50,18)}
    {label(114,33,"100 Ω",ink,'middle')}{rect(185,45,52,12,paper,paper)}
    {path('M183 51a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0',1.9,ink)}
    {label(211,28,"10 mH",ink,'middle')}{rect(246,96,32,8,paper,paper)}
    {path('M244 96h36m-36 8h36',2.4,ink)}
    {label(235,106,"1 μF",ink,'end')}
    {circle(362,51,4,paper,ink)}{circle(362,148,4,paper,ink)}{circle(262,51,3.1,ink,ink)}{circle(262,148,3.1,ink,ink)}
    {circle(56,100,22,paper)}{path('M42 100q7 -21 14 0t14 0',1.8,red)}
    {label(56,176,'Drive',gray)}{label(384,56,'+',red)}{label(384,153,'−',red)}
    {label(349,105,'Output',red)}
  </>),
  'example-3': drawing("Initial conditions in a lossless loop",
    "One closed loop has a 10 mH winding on the left and a 1 μF capacitor charged to 50 V on the right. Initial current is zero. The upper plate is taken as positive.", 167, <>
    {path('M103 31H305V131H103Z',1.6,ink)}
    {rect(96,55,14,52,paper,paper)}
    {path('M103 53a7 7 0 0 1 0 14a7 7 0 0 1 0 14a7 7 0 0 1 0 14a7 7 0 0 1 0 14',1.9,ink)}
    {label(82,87,"10 mH",ink,'end')}{rect(289,77,32,8,paper,paper)}
    {path('M287 77h36m-36 8h36',2.4,ink)}
    {label(332,87,"1 μF",ink,'start')}
    {label(202,68,'Initially',gray)}{label(202,94,'0 A',red)}
    {label(273,65,'+',red)}{label(273,107,'−',red)}
    {label(316,155,'50 V at start',red)}
  </>),
} satisfies Figures
