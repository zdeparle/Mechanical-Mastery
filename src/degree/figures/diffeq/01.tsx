import {drawing,label,path,rect,circle,arrow,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A cold probe enters the bath',
    'A small unpowered sensor at 20 °C is immersed at time zero in a bath held at 70 °C. The sensor heat capacity is 30 J/K. The transfer conductance between bath and sensor is 6 W/K.',233,<>
    {path('M54 53V207H365V53',3)}
    {path('M56 83Q70 80 83 83T110 83T137 83T164 83T191 83T218 83T245 83T272 83T299 83T326 83T352 83L363 83V205H56Z',1,gray,wash)}
    {path('M130 11V117M146 11V117',2,gray)}
    {rect(102,111,72,56,paper,inside,7)}
    {circle(138,139,26,paper,inside)}
    {label(138,145,'20 °C',inside,'middle',15)}
    {path('M174 121L225 57H248',1,inside)}
    {label(257,62,'30 J/K',inside,'start')}
    {label(226,26,'t = 0')}
    {path('M177 149H198L220 131H235',1)}
    {label(244,136,'6 W/K',ink,'start')}
    {label(209,194,'Bath held at 70 °C')}
  </>),
  'problem-2':drawing('One entry in the slope field',
    'The coordinate grid has unit spacing in both directions. A single short line segment with slope minus one is centered at t = 0, y = 1. The rest of the field is blank.',253,<>
    {path('M93 34V213M253 34V213M333 34V213M66 123H362M66 43H362',1,gray,'none','2 6')}
    {arrow(64,203,370,203,ink,true,1.2)}
    {arrow(173,222,173,18,ink,true,1.2)}
    {path('M145 95L201 151',2.7,inside)}
    {circle(173,123,4,inside,inside)}
    {label(61,128,'1',gray,'end')}{label(61,48,'2',gray,'end')}
    {label(93,230,'−1',gray)}{label(162,234,'0',gray)}{label(253,230,'1',gray)}
    {label(333,230,'2',gray)}{label(194,28,'y')}{label(389,208,'t')}
    {label(225,109,'(0, 1)',inside)}
  </>),
  assignment:drawing('Three clocks on the same coast',
    'Three rows of time ticks mark Euler steps of one, one half and one quarter of a second. All start at the same speed of 40 radians per second at time zero and end at the common two second comparison.',228,<>
    {label(64,29,'Step (s)',gray)}{label(134,30,'0')}{label(250,30,'1')}{label(366,30,'2 s')}
    {path('M134 41V192M250 41V192M366 41V192',1,gray,'none','5 4')}
    {[1,2,4].map((n,r)=><g key={n} transform={'translate(0 '+(66+53*r)+')'}>
      {label(63,5,String(1/n))}
      {path('M134 0H366',1.4,gray)}
      {Array.from({length:2*n+1},(_,j)=><g key={j}>{circle(134+116*j/n,0,4,j===2*n?inside:paper,j===2*n?inside:ink)}</g>)}
    </g>)}
    {label(209,214,'Start at 40 rad/s',gray)}
  </>)
} satisfies Figures
