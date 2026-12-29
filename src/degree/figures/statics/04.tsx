import {drawing,label,path,rect,circle,span,arrow,hatch,hub,support,paper,ink,gray,wash,red,green,type Figures} from '../Ink'

export default {
  'example-1':drawing('Roller on an inclined face',
    'A level bar is pinned at A and bears on a roller at B, 2 m to the right. The inclined face allows a push along (−0.6, 0.8). A 400 N force acts down 1.50 m from A.',236,<>
    {rect(38,126,344,14,wash,ink,7)}
    {support(50,133)}{path('M290 145V169',1,gray)}
    <g transform="translate(370 133) rotate(-36.87)">{support(0,0,true)}</g>
    {label(27,123,'A')}{label(391,124,'B')}
    {arrow(290,53,290,125)}{label(265,37,'400 N',red)}
    {arrow(365.8,127.4,327.4,76.2,green,true)}
    {label(355,63,'(−0.6, 0.8)',green)}
    {span(50,290,190,169,'1.50 m')}
    {span(50,370,222,173,'2.00 m')}
  </>),
  'example-3':drawing('Slot and adjustable actuator',
    'A pin at A carries the light bracket. The roller at B sits between two vertical walls at x = 0.30 m and y = 0.40 m. At x = 0.40 m a 300 N force acts down. At x = 0.50 m the actuator applies P upward.',298,<>
    {path('M61 210L196 30Q203 21 212 32L298 210Z',1.65,ink,wash)}
    {path('M98 194L202 58L265 194Z',1.4,ink,paper)}
    {rect(55,208,246,16,wash,ink,6)}
    {support(67.5,216)}{label(39,223,'A')}
    {hatch(219,12,12,64)}{hatch(180,12,12,64)}
    {hub(205.5,32,13.5)}{label(158,42,'B')}
    {path('M58 32H145M44 32V216M39 32H51M39 216H51M37 32H58',1,gray)}
    {label(45,129,'0.40 m',ink,'middle',15)}
    {arrow(251.5,114,251.5,207)}{label(273,101,'300 N',red)}
    {arrow(297.5,279,297.5,225)}{label(315,270,'P',red,'start')}
    {label(150,265,'x from A',gray,'middle',15)}
    {path('M235 32H317M251.5 228V242H325M306 216H325',1,gray,'none','4 4')}
    {label(361,37,'0.30 m',ink,'middle',15)}
    {label(361,220,'0.50 m',ink,'middle',15)}
    {label(361,247,'0.40 m',ink,'middle',15)}
  </>),
  'problem-1':drawing('Rail with a loaded overhang',
    'The pin is at the left end and an upward roller support is 2.00 m away. The rail continues to the right, carrying a downward 600 N load 2.50 m from the pin.',231,<>
    {rect(35,94,348,15,wash,ink,3)}
    {support(45,102)}{support(309,102,true)}
    {arrow(375,38,375,93)}{label(371,24,'600 N',red)}
    {label(45,77,'Pin')}{label(309,77,'Roller')}
    {span(45,309,171,142,'2.00 m')}
    {span(45,375,215,141,'2.50 m')}
    {path('M375 115V141',1,gray)}
  </>),
  'problem-3':drawing('A force and a couple at the tip',
    'A horizontal member is fixed into a wall at left. The free end, 0.750 m away, carries a downward 180 N force and a separate counterclockwise 30 N·m couple.',208,<>
    {hatch(43,51,20,99)}
    {rect(63,95,270,14)}
    {circle(333,102,6,wash)}
    {arrow(333,30,333,94)}
    {label(318,31,'180 N',red,'end')}
    {path('M317 135.4A37.035 37.035 0 0 0 349 68.6',2,red)}
    {path('M362 69L349 68.6L358 77Z',1.5,red,red)}
    {path('M365 121L386 153H338',1,gray)}
    {label(325,158,'30 N·m',red,'end')}
    {span(63,333,193,161,'0.750 m')}
  </>)
} satisfies Figures
