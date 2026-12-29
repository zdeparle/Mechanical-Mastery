import {drawing,label,path,rect,axis,arrow,hatch,coil,ink,gray,wash,red,type Figures} from '../Ink'

const drive=Array.from({length:161},(_,i)=>(i?'L':'M')+(64+2*i)+' '+(127-70*Math.cos(i*Math.PI/40)).toFixed(2)).join('')

export default {
  'example-2':drawing('Cosine drive at release',
    'The normalized slider is held at zero displacement and released from rest. A spring lies along the sliding direction, with no damper. The initial force arrow points right. Its value later follows 6 cos(3t).',202,<>
    {hatch(32,47,14,111)}
    {coil(46,111,185,7,12)}
    {rect(185,77,72,63,wash,ink,3)}
    {path('M47 141H376M47 147H376')}
    {axis(221,28,221,75)}
    {label(211,34,'y = 0',gray,'end')}
    {arrow(257,111,359,111)}
    {label(312,88,'At t = 0',red)}
    {label(210,183,'Input 6 cos(3t)',red)}
  </>),
  'example-3':drawing('Force reference for the phase lag',
    'The 12 N sinusoidal drive at 8 rad/s has its time origin at a positive force peak. Two full periods are shown in phase coordinates. No displacement trace or lag is marked.',263,<>
    {path('M64 37V212M64 127H385',1.25)}
    {path('M64 57H384M64 197H384M224 37V212M384 37V212',1,gray,'none','4 4')}
    {path(drive,2.35,red)}
    {label(48,62,'12',ink,'end')}{label(48,202,'−12',ink,'end')}{label(48,132,'0',gray,'end')}
    {label(67,23,'F (N)',red)}
    {label(64,234,'0')}{label(224,234,'2π')}{label(384,234,'4π')}
    {label(271,24,'Phase 8t (rad)')}
  </>)
} satisfies Figures
