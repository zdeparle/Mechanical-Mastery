import {ty,axes} from '../Plane'
import {red,green,arrow,drawing,label,path,circle,coil,ink,inside,type Figures} from '../Ink'

function winding(x:number,y:number,angle=0){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    {path('M-48 0H-40a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0H48',2)}
  </g>
}

export const model={edition:'c2e3305ca420', ...drawing('Initial slopes on the same winding',
  'A series resistance and inductance connect from the positive reference terminal on the left to the negative terminal on the right. Current i is positive to the right. Voltage u produces initial slope a above zero. The lower voltage v produces signed slope b below zero.',207,<>
  {path('M38 58H83M182 58H233M329 58H376',1.8)}
  {coil(83,58,182,6,8)}{winding(281,58)}
  {circle(38,58,4)}{circle(376,58,4)}{label(19,64,'+')}{label(395,64,'−')}
  {label(131,36,'R')}{label(280,32,'L')}{arrow(185,36,231,36,red)}{label(207,24,'i',red)}
  {axes(95,174,80,381,75,174)}
  {path('M95 126L218 90M95 126L218 157',2.3,green)}{circle(95,126,4,ink)}
  {ty(95,126,'i')}{label(226,95,'u · slope a',green,'start')}{label(226,162,'v · slope b',green,'start')}
  {label(367,195,'time')}
</>)}

export default {
  assignment:drawing('Series circuit with a sinusoidal drive',
    'A 2 V RMS source drives a 5 Ω resistor, a 50 mH inductor and a 20 µF capacitor in a single series loop. The 15 V RMS criterion applies separately to the inductor and capacitor.',203,<>
    {circle(54,111,24)}
    {path('M37 111Q45 93 54 111T71 111',1.7,red)}
    {path('M54 87V55H85M172 55H211M307 55H362V101M362 119V166H54V135',1.9)}
    {coil(85,55,172,5,9)}{label(129,34,'5 Ω')}
    {winding(259,55)}{label(261,29,'50 mH')}
    {path('M340 101H384M340 119H384',2.5)}{label(298,116,'20 µF')}
    {label(134,117,'2 V RMS',red)}
    {label(213,192,'500 or 1000 rad/s')}
  </>),
  'example-1':drawing('A step across the series winding',
    'At time zero a switch closes to put an ideal 4 V source across an 8 Ω resistor in series with a 40 mH inductor. The current starts at zero.',247,<>
    {path('M54 125V71H101M158 71H190M286 71H345V94M345 190V213H54V163',1.85)}
    {circle(54,144,19)}
    {path('M49 137H59M54 132V142M49 152H59',1.5)}
    {path('M101 71L153 43',1.9)}
    {circle(101,71,4)}{circle(158,71,4)}
    {label(112,27,'t = 0')}
    {coil(190,71,286,4,9)}
    {winding(345,142,90)}
    {label(238,40,'8 Ω')}
    {label(84,150,'4 V',ink,'start')}{label(317,149,'40 mH',ink,'end')}
    {label(210,184,'i(0) = 0',inside)}
  </>),
  'example-2':drawing('A charged capacitor and an inductor',
    'A 100 μF capacitor at 4 V is connected by a switch across a 10 mH inductor. The inductor current starts at zero. The closed loop is lossless.',235,<>
    {path('M93 121V61H174M234 61H338V83M338 179V209H93V137',1.85)}
    {winding(338,131,90)}
    {path('M174 61L230 33M63 121H123M63 137H123',2)}
    {circle(174,61,4)}{circle(234,61,4)}
    {label(173,29,'t = 0')}
    {label(46,114,'+')}{label(46,151,'−')}
    {label(112,102,'4 V',inside,'start')}
    {label(111,163,'100 μF',ink,'start')}
    {label(312,108,'10 mH',ink,'end')}
    {label(312,164,'i(0) = 0',inside,'end')}
  </>),
  'example-3':drawing('Three series elements at the drive frequency',
    'A sinusoidal source of 6 V RMS drives a series branch. The resistance is 12 Ω, the inductive reactance is 8 Ω and the magnitude of the capacitive reactance is 17 Ω.',226,<>
    {path('M50 107V65H77M177 65H233M329 65H362V118M362 136V200H50V149',1.8)}
    {coil(77,65,177,4,9)}
    {winding(281,65)}
    {circle(50,128,21)}
    {path('M36 128Q43 109 50 128T64 128',1.7,inside)}
    {path('M334 118H390M334 136H390',2.5)}
    {label(90,133,'6 V RMS',inside,'start')}
    {label(127,33,'R = 12 Ω')}
    {label(278,33,'XL = 8 Ω')}
    {label(319,133,'|XC| = 17 Ω',ink,'end')}
  </>)
} satisfies Figures
