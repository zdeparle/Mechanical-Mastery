import {drawing,ink,paper,wash,path,rect,circle,label,axis,arrow,hatch} from '../../Ink'

export default drawing('Slider on the extension branch',
  'A crank of radius a turns about the fixed center O. A longer rod L joins its pin to the slider on the right. Angle θ is measured from the positive travel direction. Lengths are schematic and there is no sensor datum.',230,<>
    {path('M309 142 H401 M242 200 H401',2)}
    {hatch(242,202,159,11,12)}
    {axis(17,171,398,171)}
    {path('M48 171 L116 61 L324 171',18)}
    {path('M48 171 L116 61 L324 171',14,paper)}
    {rect(290,145,68,52,paper,ink,6)}
    {circle(48,171,16,wash,ink,1.5)}
    {[[48,171],[116,61],[324,171]].map(([x,y])=><g key={x}>{circle(x,y,7,paper,ink,1.9)}{circle(x,y,2,ink)}</g>)}
    {path('M104 171 A56 56 0 0 0 85.5 129.41',1.3)}
    {label(115,139,'θ',ink,'middle',19)}{label(51,106,'a',ink,'middle',19)}
    {label(225,91,'L',ink,'middle',19)}
    {label(47,210,'O',ink,'middle',18)}
    {label(137,34,'crank pin',ink,'middle',17)}
    {label(337,122,'slider',ink,'middle',17)}
    {arrow(281,60,390,60,ink,true,1.7)}
    {label(336,43,'+ travel',ink,'middle',17)}
  </>)
