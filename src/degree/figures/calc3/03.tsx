import {drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Two views of one turn',
    'In the xy plan, the path starts at (3, 0) cm and runs counterclockwise. In the xz view the horizontal coordinate follows the cosine while the height increases as 4u. The two views use the same centimeter scale.',333,<>
    {label(93,26,'Plan')}{label(301,26,'Elevation')}
    {path('M182 15V315',1,gray)}
    {axis(24,163,165,163)}{axis(94,85,94,240)}
    {circle(94,163,30,'none',inside,2.25)}
    {circle(124,163,4,red,red)}
    {path('M135.57 139A48 48 0 0 0 52.43 139L53 126M52.43 139L64 133',1.7,motion)}
    {label(75,90,'y',gray)}{label(156,184,'x',gray)}
    {label(94,270,'r = 3 cm')}
    {label(94,296,'u = 0 at +x',red)}
    {axis(305,314,305,34)}{axis(215,298,396,298)}
    {path(Array.from({length:97},(_,i)=>(i?'L':'M')+(305+30*Math.cos(i*Math.PI/48)).toFixed(3)+' '+(298-40*i*Math.PI/48).toFixed(3)).join(''),2.25,inside)}
    {circle(335,298,4,red,red)}
    {path('M275 46.673V298M335 46.673V298',1,gray,'none','5 4')}
    {label(288,51,'z',gray)}{label(397,319,'x',gray)}
    {label(297,321,'0',gray)}
    {label(374,50,'u = 2π',inside,'middle',15)}
  </>),
  'problem-1':drawing('A cart at the bend',
    'Plan view. A cart moves at 4 m/s along the tangent of a track whose local radius is 2.5 m. A dotted radius extends from the local center C. The direction shown is one possible direction of travel.',243,<>
    {path('M215 207L215 44',1.4,gray,'none','5 4')}
    {path('M66.104 140.7A163 163 0 0 1 363.896 140.7',8,ink)}
    {path('M66.104 140.7A163 163 0 0 1 363.896 140.7',4,wash)}
    {rect(191,29,48,30,paper,ink,3)}
    {circle(215,44,3,ink)}{circle(215,207,3,ink)}
    {label(196,213,'C')}
    {arrow(248,44,343,44,motion)}
    {label(296,26,'4 m/s',motion)}
    {label(233,138,'2.5 m',ink,'start')}
  </>)
} satisfies Figures
