import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,inside,motion,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("One beam element between built-in ends",
    "A 3 m horizontal beam is clamped at both ends. A uniform downward line load of 2 kN/m acts across its entire length. The end nodes coincide with the clamp faces.",197,<>
    {hatch(28,67,17,81)}{hatch(375,67,17,81)}
    {rect(45,105,330,16)}
    {axis(21,113,399,113)}
    {circle(45,113,4,inside,inside)}{circle(375,113,4,inside,inside)}
    {label(210,25,'2 kN/m',red)}
    {path('M45 41H375',1.7,red)}
    {Array.from({length:11},(_,i)=><g key={i}>{arrow(60+30*i,41,60+30*i,104,red,false,1.6)}</g>)}
    {span(45,375,183,152,'3 m')}
  </>),
  'example-3':drawing("A rigid offset at a cantilever tip",
    "The centerline extends 0.800 m from the wall. At the free node, a rigid arm rises 0.120 m. A 300 N horizontal force acts at its top, parallel to the beam.",219,<>
    {hatch(30,67,16,93)}
    {rect(46,101,260,18)}
    {rect(300,65,12,51,wash)}
    {axis(23,110,379,110)}
    {circle(306,110,4,inside,inside)}
    {arrow(306,71,406,71)}{label(355,57,'300 N',red)}
    {path('M349 71V110 M346 79L349 71L352 79 M346 102L349 110L352 102',1,gray)}
    {path('M350 91H377V136',1,gray)}
    {label(370,153,'0.120 m')}
    {label(232,40,'Rigid arm')}{path('M255 48L298 72',1,gray)}
    {label(227,149,'End node',inside)}{path('M271 143L306 114',1,inside)}
    {span(46,306,198,165,'0.800 m')}
  </>),
  'problem-3':drawing("Sign convention at a beam tip",
    "The left end is clamped and the right end is free. A 300 N force acts downward at the right tip. A separate counterclockwise arc shows the positive rotation convention.",207,<>
    {hatch(31,72,18,76)}{rect(49,103,296,16)}
    {axis(23,111,371,111)}
    {arrow(345,21,345,102)}
    {label(359,48,'300 N',red,'start')}
    {span(49,345,186,154,'2 m')}
    {path('M202 61A26 26 0 1 0 154 66',1.8,motion,'none','5 4')}
    {arrow(150,57,154,66,motion,true)}
    {label(177,60,'+',motion)}
    {label(222,64,'Rotation',motion,'start')}
  </>),
} satisfies Figures
