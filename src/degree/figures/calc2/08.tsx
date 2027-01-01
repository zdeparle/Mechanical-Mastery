import {drawing,axis,green,motion,ink,wash,gray,red,circle,arrow,label,hatch,path,type Figures} from '../Ink'
import {guide,trace,tx,ty,axes} from '../Plane'

const loop=(u:number)=>[156+72*(u*u-1),156-22*(u*u*u-u)] as const
const roll=(u:number)=>[66+45*(u-Math.sin(u)),169-45*(1-Math.cos(u))] as const
export const model={edition:'b07b82bf41e9', ...drawing('Two vectors at the same instant',
  'Each panel uses x right and y up. The velocity points right and down with components v and −u. The acceleration points left and up with components −a and b. The two panels use separate scales.',221,<>
  {axes(48,62,19,185,21,178)}{axes(361,150,19,401,229,181)}
  {label(185,47,'x')}{label(31,26,'y')}{label(400,174,'x')}{label(381,26,'y')}
  {guide('M48 62H161V151H48M361 150H249V52H361')}
  {arrow(48,62,161,151,red)}{arrow(361,150,249,52,green)}
  {circle(48,62,3,ink)}{circle(361,150,3,ink)}
  {label(104,52,'v')}{label(30,112,'−u')}{label(305,172,'−a')}{label(381,108,'b')}
  {label(111,202,'velocity',red)}{label(305,202,'acceleration',green)}
</>)}

export default {
  'example-1':drawing('A plotting path that crosses itself',
    'The curve passes through the origin twice. It has a small loop to the left and two branches to the right. The horizontal and vertical axis scales differ.',308,<>
      {axes(156,156,9,392,38,296)}
      {path(trace(loop,-2,2,256),2.35,green)}
      {ty(156,46,'5')}{ty(156,266,'−5')}
      {tx(84,156,'−1',29)}{tx(228,156,'1')}{tx(300,156,'2')}
      {label(379,177,'x')}{label(177,21,'y')}
      {circle(156,156,3.1,ink)}
      {label(302,27,'u = 2',green)}
      {label(301,295,'u = −2',green)}
    </>),
  'example-2':drawing('Direction along the upper arc',
    'The point starts at (3, 0) cm and moves counterclockwise through (0, 2) to (−3, 0). Only the upper half of the ellipse is traversed.',228,<>
      {path('M54 184A156 104 0 0 1 366 184Z',1.95,green,wash)}
      {axes(210,184,21,401,20)}
      {path('M284 64Q211 30 143 61',1.9,motion)}
      {arrow(153,57,136,64,motion,false,1.7)}
      {label(271,32,'Travel',motion)}
      {ty(210,80,'2')}{tx(54,184,'−3')}{tx(210,184,'0')}{tx(366,184,'3')}
      {label(389,163,'x')}{label(228,22,'y')}
      {circle(366,184,4,green,green)}{label(312,155,'Start',green)}
      {label(109,155,'End',green)}
      {label(135,205,'cm',gray)}
    </>),
  'example-3':drawing('A rim mark followed through one turn',
    'The wheel rolls to the right without slipping. The rim point starts on the ground, rises above the wheel center and returns to the ground. The dashed line follows the center.',229,<>
      {hatch(12,169,395,13)}
      {circle(66,124,45,wash)}
      {circle(66,124,4)}
      {axis(10,124,403,124)}
      {path('M348.74 169A45 45 0 1 1 348.74 79A45 45 0 1 1 348.74 169Z',1.2,gray,'none','5 4')}
      {path(trace(roll,0,2*Math.PI,180),2.4,green)}
      {arrow(66,124,34.18,92.18,ink,false,1.25)}{label(43,127,'R')}
      {arrow(81,51,304,51,motion)}{label(197,36,'Roll without slip',motion)}
      {circle(66,169,4,red,red)}{circle(348.74,169,4,red,red)}
      {label(66,208,'Start',red)}{label(349,208,'One turn',red)}
      {label(209,157,'Center path',gray)}{path('M209 140V124',1,gray)}
    </>),
  assignment:drawing('A quarter turn of the pickup head',
    'In plan, the pickup starts on the positive x-axis and moves counterclockwise to the positive y-axis on a circular arc of radius 0.40 m. The radial line shows an intermediate position.',263,<>
      {axes(116,218,13,374,72,240)}
      {path('M300 218A184 184 0 0 0 116 34',2.7,green)}
      {path('M116 218L246.11 87.89',1.6)}
      {path('M165 218A49 49 0 0 0 150.65 183.35',1.45,gray)}
      {label(179,198,'θ')}
      {circle(246.11,87.89,5,green,green)}
      {circle(116,34,4,red,red)}{circle(300,218,4,red,red)}
      {label(79,39,'Finish',red)}{label(297,243,'Start',red)}
      {label(127,20,'y')}{label(378,240,'x')}{label(99,237,'O')}
      {path('M187 147L147 104H98',1,gray)}{label(66,101,'0.40 m')}
      {path('M314 170A204 204 0 0 0 296 122',1.6,motion)}
      {arrow(298,126,291,112,motion,false,1.6)}
      {label(351,120,'Motion',motion)}
    </>)
} satisfies Figures
