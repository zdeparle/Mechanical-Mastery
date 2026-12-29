import {drawing,arrow,axis,circle,hub,label,path,rect,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("A straight scan above the shoulder",
    "The shoulder is at the origin. The horizontal segment lies 0.10 m above it and spans x from −0.40 to +0.40 m. Separate link silhouettes show lengths of 0.50 and 0.25 m at matching scale.",256,<>
    {arrow(25,106,395,106,gray,true,1.4)}{arrow(210,134,210,11,gray,true,1.4)}
    {label(395,128,'x',gray)}{label(193,23,'y',gray)}
    {path('M50 66H370',2.3,motion)}
    {[50,370].map((x,i)=><g key={x}>
     {path(`M${x} 66v40`,1,gray,'none','4 4')}
     {circle(x,66,4,motion,motion)}
     {label(x,47,i?'+0.40':'−0.40',motion)}
    </g>)}
    {label(115,91,'y = 0.10 m',motion)}
    {hub(210,106,10)}{label(228,132,'Shoulder',ink,'start')}
    {path('M18 152H402',1,gray,'none','3 5')}
    {[[38,238],[280,380]].map(([x,z],i)=><g key={x}>
     {rect(x-10,180,z-x+20,20,wash,ink,10)}
     {circle(x,190,5)}{circle(z,190,5)}
     {label((x+z)/2,228,i?'0.25 m':'0.50 m')}
    </g>)}
  </>),
  'problem-3':drawing("Two headings near the negative x direction",
    "On the same circular coordinate, the initial heading is 170 degrees above the positive x reference and the goal is written as −170 degrees. Both are drawn from one pivot. No rotation path is specified.",235,<>
    {circle(212,116,92,paper,gray,1)}
    {axis(77,116,369,116)}{axis(212,10,212,224)}
    {[-1,1].map(v=><g key={v}>
      {arrow(212,116,212-92*Math.cos(Math.PI/18),116+v*92*Math.sin(Math.PI/18),v<0?ink:inside,true,1.65)}
    </g>)}
    {circle(212,116,4,ink,ink)}
    {label(329,105,'0°',gray)}
    {label(81,91,'+170°')}
    {label(81,154,'−170°',inside)}
  </>),
  'assignment':drawing("Three possible scanner bases",
    "One horizontal scan runs from −0.40 to +0.40 m. All three candidate shoulders lie directly below the midpoint, at y coordinates −0.15, −0.30 and −0.60 m. The drawing uses equal scales.",299,<>
    {path('M66 46H354',2.6,motion)}{circle(66,46,4,motion,motion)}{circle(354,46,4,motion,motion)}
    {label(66,30,'−0.40',motion)}{label(354,30,'+0.40',motion)}
    {label(210,30,'y = 0',motion)}
    {axis(210,51,210,280)}
    {[.15,.30,.60].map(d=><g key={d}>
      {hub(210,46+360*d,12)}{label(238,51+360*d,'−'+d.toFixed(2)+' m',ink,'start')}
    </g>)}
    {label(104,130,'Shoulder',gray)}{label(104,151,'locations',gray)}
    {path('M145 135L196 105 M149 146L196 153 M145 153L196 258',1,gray)}
    {label(24,283,'x, y in m',gray,'start',14)}
  </>),
} satisfies Figures
