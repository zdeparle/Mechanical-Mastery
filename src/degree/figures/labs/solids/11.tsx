import {drawing,ink,paper,gray,inside,path,rect,circle,label,arrow} from '../../Ink'

export default drawing('Directions of the four grids',
  'The four sensing axes meet at one point. The 0° axis runs along x. Counterclockwise rotations of 45°, 90° and 135° give the other grid directions.',245,<>
    {[0,45,90,135].map(a=><g key={a} transform={'translate(206 132) rotate('+(-a)+')'}>
      {path('M-90 0 H90',1.25,gray)}
      {rect(35,-5,48,10,paper,inside)}
    </g>)}
    {circle(206,132,5,ink)}
    {label(206,29,'90°',ink,'middle',18)}
    {label(105,63,'135°',ink,'middle',18)}
    {label(298,63,'45°',ink,'middle',18)}
    {label(334,138,'0°',ink,'middle',18)}
    {arrow(353,132,383,132,ink,true,1.5)}
    {label(400,138,'x',ink,'middle',18)}
    {label(113,221,'grid axes',inside,'middle',17)}
  </>)
