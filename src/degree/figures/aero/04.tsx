import {drawing,arrow,axis,circle,label,path,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("A point outside the cylinder",
    "The cylinder radius is 0.10 m. The evaluation point is directly above the center at radius 2a and polar angle 90° measured from positive x. Air moves to the right at 12 m/s.",253,<>
    {circle(221,165,68,wash)}
    {arrow(133,165,392,165,gray,true,1.4)}
    {path('M221 165V29 M221 140H246V165',1.2)}
    {circle(221,29,4.5,inside,inside)}
    {label(237,34,'r = 2a',inside,'start')}
    {label(264,152,'90°')}
    {label(378,185,'+x',gray)}
    {[105,165,225].map(y=><g key={y}>{arrow(24,y,113,y,motion,true,1.6)}</g>)}
    {label(71,82,'12 m/s',motion)}
    {path('M221 165L172.92 213.08 M175.5 203L172.92 213.08L183 210',1.3)}
    {label(216,193,'a')}
    {label(327,229,'a = 0.10 m')}
  </>),
  'assignment':drawing("Front and rear arcs in a pressure survey",
    "Flow travels to the right. The upstream tap is at 180°, the upper side tap at 90° and the rear tap at 0°. Only the open right semicircle receives a −1.60 change to Cp. Its endpoints are excluded.",241,<>
    {circle(213,120,79,wash)}
    {axis(110,120,334,120)}{axis(213,32,213,206)}
    {path('M213 41A79 79 0 0 1 213 199',3.4,inside)}
    {circle(213,41,4.5,paper,inside)}{circle(213,199,4.5,paper,inside)}
    {circle(134,120,4,ink,ink)}{circle(292,120,4,ink,ink)}
    {label(213,24,'90°')}{label(179,108,'180°')}{label(317,112,'0°')}
    {label(212,226,'−90°')}
    {arrow(21,120,100,120,motion)}{label(58,102,'Air',motion)}
    {path('M275 169L307 191H330',1,inside)}
    {label(352,164,'ΔCₚ',inside)}
    {label(368,196,'−1.60',inside)}
  </>),
} satisfies Figures
