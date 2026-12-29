import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("A common line and two equal paths",
    "The pump supplies 16 − q² metres at total q in L/s. The common line loses q² metres. Two parallel paths each lose 8 times the square of their individual flow in L/s, in metres.", 242, <>
    {path('M33 113H178V68H362V158H178V113 M362 113H396',2)}
    {circle(73,113,19,paper,ink,1.9)}{path('M73 94L92 113L73 132',1.6)}
    {circle(178,113,4,ink,ink)}{circle(362,113,4,ink,ink)}
    {arrow(111,113,158,113,motion)}
    {arrow(200,68,239,68,motion)}{arrow(200,158,239,158,motion)}
    {label(135,98,'q',motion)}
    {rect(253,51,83,34,wash,ink,3)}{rect(253,141,83,34,wash,ink,3)}
    {label(294,74,'8q₁²')}{label(294,164,'8q₂²')}
    {label(74,49,'Pump head')}{label(74,73,'16 − q²')}
    {label(115,151,'Loss q²')}{label(193,211,'Heads in m · Flows in L/s',gray)}
  </>),
  'assignment': drawing("A filter in the B path alone",
    "In a closed loop the pump and common line carry the total flow. A and B share two junctions. Head loss in A stays 4qA² while the loss coefficient in B changes from 9 to 16. Head is in m and flow in L/s.", 252, <>
    {path('M94 76V37H366V76 M94 76V116H366V76 M94 76H40V199H397V76H366',2)}
    {circle(94,76,4,ink,ink)}{circle(366,76,4,ink,ink)}
    {rect(171,20,132,34,wash,ink,3)}
    {rect(151,99,172,34,wash,ink,3)}
    {label(237,43,'A   4qA²')}
    {label(237,122,'B  9qB² → 16qB²',red)}
    {arrow(109,37,146,37,motion)}{arrow(109,116,141,116,motion)}
    {arrow(40,158,40,96,motion)}
    {circle(114,199,20,paper,ink,1.9)}
    {path('M114 179L94 199L114 219',1.6)}
    {arrow(365,199,317,199,motion)}
    {label(115,165,'Pump 8 − 2q²')}{label(283,184,'Common 1.5q²')}
    {label(235,239,'Head in m · Flow in L/s',gray)}
  </>),
} satisfies Figures
