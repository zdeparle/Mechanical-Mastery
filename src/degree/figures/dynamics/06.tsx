import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, support, hub, type Figures} from '../Ink'

export default {
  'example-2': drawing("One pin moves along each guide",
    "A slides to the right at 0.60 m/s from (0, 0.30) m. B lies at (0.40, 0) m in a vertical guide. The pins belong to one rigid link. The dashed lines locate the coordinate origin.", 238, <>
    {axis(111,48,111,210)}{axis(87,190,369,190)}
    {path('M78 38H358 M78 54H295 M295 54V222 M311 54V222',1.5)}
    {rect(87,30,48,32,wash,ink,4)}{rect(286,166,34,48,wash,ink,4)}
    {path('M111 46L303 190',15)}{path('M111 46L303 190',12,paper)}
    {circle(111,46,5,paper,red,2)}{circle(303,190,5,paper,red,2)}
    {label(75,30,'A')}{label(340,197,'B')}
    {arrow(150,46,240,46,motion)}{label(197,28,'0.60 m/s',motion)}
    {circle(111,190,3,ink)}{label(90,208,'O',gray)}
    {label(46,128,'0.30 m',gray)}{label(199,212,'0.40 m',gray)}
    {path('M82 46H46V108M46 140V190H81',1,gray)}
    {path('M42 55L46 46L50 55 M42 181L46 190L50 181',1,gray)}
  </>),
  'example-3': drawing("Four wheel centers in plan",
    "The rear left and rear right wheel centers move forward at 1.20 and 1.80 m/s. The front centers are 0.80 m ahead, each 0.30 m from the centerline. Open circles mark front pivots. Forward is +x and left is +y.", 281, <>
    {rect(104,73,200,112,wash,ink,13)}
    {path('M104 54V204 M304 54V204 M132 90L275 168 M132 168L275 90',1.5)}
    {axis(52,129,387,129)}
    {rect(81,46,46,16,wash,ink,4)}{rect(81,196,46,16,wash,ink,4)}
    {circle(104,54,4,paper)}{circle(104,204,4,paper)}{hub(304,54,10)}{hub(304,204,10)}
    {arrow(129,54,193,54,motion)}{label(161,36,'1.20 m/s',motion)}
    {arrow(129,204,225,204,motion)}{label(177,229,'1.80 m/s',motion)}
    {span(104,304,266,232,'0.80 m')}
    {arrow(42,129,42,80,gray,true,1.5)}{label(42,68,'+y',gray)}
    {arrow(335,129,388,129,gray,true,1.5)}{label(382,114,'+x',gray)}
    {path('M320 54H350V129M346 63L350 54L354 63 M346 120L350 129L354 120',1,gray)}
    {label(351,93,'0.30 m',gray,'middle',15)}
    {label(304,31,'Front pivots',gray)}
  </>),
  'assignment': drawing("An offset marker on a coupler",
    "O is fixed. A is at (0.060, 0.080) m. The coupler joins A to B at (0.360, 0) m on a horizontal guide. Marker C is 0.150 m right and 0.050 m above A. The crank turns at 8.0 rad/s counterclockwise.", 250, <>
    {path('M264 155H398 M264 173H398',1.5)}{axis(30,164,401,164)}
    {support(52,164)}{rect(317,147,46,34,wash,ink,3)}
    {path('M52 164L100 100',15)}{path('M52 164L100 100',11,wash)}
    {path('M100 92L220 52L345 158Q355 176 338 173L98 109Q86 105 100 92Z',1.6,ink,wash)}
    {path('M100 100L340 164',1,gray,'none','5 4')}
    {circle(52,164,5)}{circle(100,100,6)}{circle(340,164,6)}
    {circle(220,60,4,red,red)}
    {label(31,151,'O')}{label(86,90,'A')}{label(362,138,'B')}{label(235,57,'C',red)}
    {span(100,220,30,49,'0.150 m')}{path('M100 50V89',1,gray)}
    {path('M228 60H283V100H110M280 68L283 60L286 68 M280 92L283 100L286 92',1,gray)}
    {label(296,86,'0.050 m',gray,'start')}
    {span(52,340,233,195,'0.360 m')}
    {path('M51 117A47 47 0 0 1 99 166',2,motion,'none','6 4')}
    {path('M63 113L51 117L61 122Z',1,motion,motion)}{label(150,189,'8.0 rad/s',motion)}
  </>),
} satisfies Figures
