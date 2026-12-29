import {drawing,label,path,circle,coil,ink,inside,type Figures} from '../Ink'

function winding(x:number,y:number,angle=0){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    {path('M-48 0H-40a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0H48',2)}
  </g>
}

export default {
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
