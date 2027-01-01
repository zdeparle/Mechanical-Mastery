import {axes} from '../Plane'
import {green,drawing,label,path,rect,circle,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

function out(x:number,y:number){
  return <g key={x+','+y}>{circle(x,y,8,paper,inside,1.4)}{circle(x,y,2.1,inside,inside,1)}</g>
}

export const model={edition:'04e6b67aba6b', ...drawing('Selector and second field region',
  'A positive ion travels to the right on the x-axis toward the origin. To the left a uniform electric field E points up. Dots denote magnetic fields toward the reader, B in the selector and b on the right. Only the incoming path is shown.',227,<>
  {rect(23,42,183,130,wash,gray)}
  {axes(206,110,12,401,20,183)}
  {[47,117,173,258,314,370].map(x=><g key={x}>{out(x,61)}{out(x,150)}</g>)}
  {arrow(84,153,84,58,green)}{label(67,83,'E',green)}
  {circle(126,110,10,paper,red)}{label(126,115,'+',red)}
  {arrow(138,110,190,110,motion)}
  {label(132,29,'B',inside)}{label(314,29,'b',inside)}
  {label(225,22,'y')}{label(401,136,'x')}{label(222,133,'O')}
  {label(114,209,'selector')}{label(310,209,'E = 0')}
</>)}

export default {
  assignment:drawing('Polarity on the Hall plate',
    'Top view. Right is +x, up is +y, and +z points toward the reader. The meter subtracts the bottom contact potential from the top one. The positive-current convention is to the right. The magnetic field sign is unknown.',216,<>
    {rect(95,66,217,83,wash,ink,2)}
    {path('M205 66V36H365V88M205 149V177H365V130',1.7)}
    {circle(205,66,4,ink)}{circle(205,149,4,ink)}
    {circle(365,109,21)}{label(365,115,'V')}{label(385,84,'+')}{label(385,144,'−')}
    {label(167,54,'+y')}{label(167,172,'−y')}
    {arrow(37,108,142,108,red)}{label(54,95,'+I',red)}
    {arrow(256,108,323,108,ink,true,1.3)}{label(292,98,'+x')}
    {out(210,110)}{label(232,100,'+z',inside)}
    {label(205,207,'thickness 0.10 mm along z')}
  </>),
  'example-1':drawing('The tracer as it enters the field',
    'View along the negative z direction. Dotted circles denote the +z magnetic field pointing toward the reader. A positive tracer has initial velocity 3 m/s to the right, along +x.',247,<>
    {[56,119,182,245,308,371].map(x=><g key={x}>{out(x,67)}{out(x,173)}</g>)}
    {label(210,31,'B = 0.5 T out of page',inside)}
    {arrow(160,120,286,120,motion)}
    {label(221,104,'3 m/s',motion)}
    {circle(145,120,12,paper,red,2)}
    {path('M139 120H151M145 114V126',1.8,red)}
    {label(119,126,'+2 μC',red,'end')}
    {arrow(329,137,389,137,gray,true,1.4)}
    {arrow(329,137,329,91,gray,true,1.4)}
    {label(399,142,'x',gray)}{label(312,101,'y',gray)}
    {label(211,220,'Mass 4 × 10⁻⁸ kg')}
  </>),
  'example-2':drawing('Edge view of the winding',
    'The edge of a flat coil lies horizontally. Its current-defined normal points straight up. A field of 0.20 T points 30 degrees to the right of that normal. The coil has 40 turns of 6 cm² each.',239,<>
    {rect(47,163,326,10,wash,ink,5)}
    {arrow(168,163,168,19,gray,true)}
    {label(149,34,'n',gray)}
    {arrow(168,163,248,24.436,inside,true)}
    {label(264,49,'B = 0.20 T',inside,'start')}
    {path('M168 79A84 84 0 0 1 210 90.254M168 150H155V163',1.2,gray)}
    {label(197,65,'30°')}
    {label(210,200,'40 turns  ·  6 cm² per turn')}
    {label(210,225,'I = 0.5 A',red)}
  </>),
  'example-3':drawing('Transverse contacts on the Hall plate',
    'A plate extends in x from left to right between two transverse contacts. Its y width is 5 mm. Electrons drift to the left. The 0.4 T field points out of the page. V(+y) is at the top, V(−y) at the bottom.',268,<>
    {rect(48,61,289,144,wash)}
    {[84,144,204,264,318].map(x=><g key={x}>{out(x,85)}{out(x,181)}</g>)}
    {arrow(273,133,113,133,motion)}
    {label(194,119,'0.020 m/s',motion)}
    {label(195,158,'Electrons',motion)}
    {circle(192,61,5)}{circle(192,205,5)}
    {path('M192 55V42M192 211V224',1.45)}
    {label(192,29,'V(+y)')}{label(192,248,'V(−y)')}
    {path('M347 61H390M347 205H390M380 61V205M377 71L380 61L383 71M377 195L380 205L383 195',1.1,gray)}
    {label(380,138,'5 mm')}
    {label(45,29,'0.4 T out',inside,'start')}
    {label(332,246,'+x',gray)}
    {arrow(350,240,397,240,gray,true,1.4)}
  </>)
} satisfies Figures
