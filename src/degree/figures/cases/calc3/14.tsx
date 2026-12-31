import {drawing,arrow,circle,label,path,gray,ink,inside,motion,type Drawing} from '../../Ink'
// Plot the exact z of the prescribed path, with the endpoint reset at a fixed plan position.
const profile=Array.from({length:181},(_,i)=>{
  const t=2*Math.PI*i/180,x=.5+1.5*Math.cos(t),y=-.25+.75*Math.sin(t)
  const z=.12*x*x*x+.24*x*y-.18*y*y+.28*i/180
  return (i?'L':'M')+(33+283*i/180).toFixed(3)+' '+(153.626-108*z).toFixed(3)
}).join(' ')
export default {
  main:drawing("Plan of the raised oval",
    "The drawing looks down the positive z axis. The ellipse is displaced to the right and below the origin. The follower starts at the rightmost point and travels counterclockwise. Elevation varies around the lap.",238,<>
    {arrow(23,99,400,99,ink,true,1.2)}
    {arrow(149,217,149,17,ink,true,1.2)}
    {label(398,86,'x')}
    {label(133,23,'y')}
    {path('M349 124 A150 75 0 1 0 49 124 A150 75 0 1 0 349 124 Z',2.4,inside)}
    {label(209,150,'D',inside)}
    {circle(349,124,5,ink,ink)}
    {label(357,150,'Start',ink,'start')}
    {path('M349 124 A150 75 0 0 0 289 64',3,motion,'none','6 4')}
    {path('M299 73 L289 64 L303 64 Z',1.4,motion,motion)}
    {label(315,29,'z = f(x,y)',inside)}
    {label(132,91,'O')}
  </>),
  transfer:drawing("Elevation along the lap",
    "Actual height z is shown against angle. The trace is the raised spatial path, ending above its own start at the same plan coordinates. A vertical return closes the lap with an elevation change of 0.28 m.",216,<>
    {arrow(33,153.626,384,153.626,ink,true,1.2)}
    {arrow(33,201,33,14,ink,true,1.2)}
    {label(15,25,'z')}
    {label(394,159,'θ')}
    {label(20,172,'0')}
    {label(316,182,'2π')}
    {path(profile,2.6,inside)}
    {path('M316 34 V159',1,gray,'none','4 5')}
    {circle(33,64.12,4,inside,inside)}
    {path('M33 64.12 H24',1.1,gray)}
    {path('M287 64.12 H341',1,gray)}
    {arrow(316,34,316,64.12,motion)}
    {label(329,29,'Return',motion,'start')}
    {label(335,54,'0.28 m',motion,'start')}
    {label(73,45,'Start',inside)}
    {label(158,81,'z along the lap',inside)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
