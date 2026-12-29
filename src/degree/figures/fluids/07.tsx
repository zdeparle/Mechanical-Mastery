import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two pressure ports in the same stream",
    "Water flows right past a probe with a forward-facing opening and a flush side opening. Separate pressure passages lead to a 4.50 kPa differential reading. The small elevation difference is neglected.", 211, <>
    {[55,105,155].map(y=><g key={y}>{arrow(20,y,98,y,motion)}</g>)}
    {label(59,34,'Water',motion)}
    {path('M122 96Q133 82 158 82H356V128H158Q133 128 122 114Z',1.8,ink,wash)}
    {path('M122 105H356 M240 82V94H356',8,paper)}
    {path('M122 101H356 M122 109H356 M236 82V98H356 M244 82V90H356',1.1,ink)}
    {path('M230 82H236 M244 82H250 M122 96V101 M122 109V114',2.2,red)}
    {path('M240 76V45H268M120 108L101 168H154',1,gray)}
    {label(280,51,'Side',red,'start')}{label(166,174,'Front',red,'start')}
    {label(284,197,'Difference 4.50 kPa')}{label(379,148,'NTS',gray)}
  </>),
  'example-3': drawing("Pumping between open tanks",
    "Two open water surfaces share atmospheric pressure. The outlet surface is 7 m higher. A pump transfers 8 L/s through the connection with 3 m of total loss. Efficiency is 0.65.", 244, <>
    {rect(26,135,112,66,wash,wash)}{rect(283,46,111,70,wash,wash)}
    {path('M26 99V201H138V105 M283 20V116H394V20',2.1)}
    {path('M26 135H138',1.75,green)}{path('M50 125l7 10l7 -10Z M48 139h18m-13 4h8',1.3,green)}{path('M283 46H394',1.75,green)}{path('M363 36l7 10l7 -10Z M361 50h18m-13 4h8',1.3,green)}
    {path('M94 173H254V85H321',13,ink)}
    {path('M88 173H254V85H327',9,paper)}
    {circle(191,173,19,paper,ink,1.9)}{path('M191 154L210 173L191 192',1.6)}
    {arrow(254,148,254,104,motion)}{label(274,154,'8 L/s',motion,'start')}
    {label(147,222,'Efficiency 0.65')}{label(321,222,'Loss 3 m')}
    {path('M136 46H169M136 135H169M164 46V135',1,gray)}
    {path('M164 46l-3 9h6ZM164 135l-3 -9h6Z',1,gray,gray)}
    {label(173,95.5,'7 m',ink,'start',15)}
    {path('M170 46H283',1,gray,'none','4 4')}
    {label(64,86,'Air')}{label(331,30,'Air')}
  </>),
  'assignment': drawing("Three stations in a horizontal passage",
    "The stream moves right. At A and C the speeds are both 2 m/s. Speed at the smaller section B is 8 m/s. Gauge pressures from A to C are 90, 57 and 84 kPa respectively. The passage shape is schematic.", 211, <>
    {path('M21 61H96L183 81H239L330 61H399 M21 141H96L183 121H239L330 141H399',2)}
    {axis(19,101,401,101)}
    {[65,211,363].map((x,i)=><g key={x}>
     {path('M'+x+' 49V151',1.2,gray,'none','4 4')}
     {label(x,24,['A','B','C'][i])}
     {label(x,47,['90 kPa','57 kPa','84 kPa'][i],red)}
     {label(x,173,['2 m/s','8 m/s','2 m/s'][i],motion)}
    </g>)}
    {arrow(45,101,85,101,motion)}{arrow(131,101,291,101,motion)}{arrow(343,101,383,101,motion)}
    {label(210,194,'Gauge pressures · NTS',gray)}
  </>),
} satisfies Figures
