import {drawing,arrow,axis,circle,label,path,rect,gray,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Hollow pin and transverse load",
    "The side view marks both shear planes on the pin. The end view shows the 12 mm outside diameter and concentric 6 mm bore.",202,<>
    {rect(23,69,197,69)}{path('M24 86.25H219 M24 120.75H219',1.2,gray,'none','5 4')}
    {axis(77,48,77,162)}{axis(166,48,166,162)}{label(121,184,'shear planes')}
    {arrow(121.5,11,121.5,68)}{label(139,37,'15 kN',red,'start')}
    {circle(310,103,57,wash)}{circle(310,103,28.5)}
    {path('M350.305 62.695L370 41 M310 131.5V164H327',1,gray)}
    {label(361,31,'Ø12 mm')}{label(358,186,'Ø6 mm')}
  </>),
  b:drawing("Two pin designs in side view",
    "The pin in A has diameter d and one marked shear plane. The diameter in B is d/2 and two planes are marked. Both pins carry a transverse load.",191,<>
    {label(106,28,'A')}{label(314,28,'B')}
    {rect(40,65,132,68)}{rect(248,82,132,34)}
    {axis(106,44,106,153)}{axis(289,44,289,153)}{axis(339,44,339,153)}
    {label(106,177,'Ød')}{label(314,177,'Ø(d/2)')}
  </>)
} satisfies PairDrawings
