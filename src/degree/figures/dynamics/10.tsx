import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, hatch, hub, type Figures} from '../Ink'

export default {
  'example-3': drawing("Entry onto a different surface",
    "A 5 kg disk of radius 0.20 m meets the new surface while rolling downhill at 2 m/s. The ramp drops three units per four horizontal units. The highlighted strip has static and kinetic coefficients 0.15 and 0.12. There is no step.", 278, <>
    {path('M22 54.25L298 261.25',2)}{path('M134.2 138.4L298 261.25',3.5,red)}
    {path('M17 61L293 268',1.3,gray)}
    {circle(169,92,58,wash)}{circle(169,92,5,paper)}{label(174,68,'5 kg')}
    {path('M169 92L134.2 138.4 M136 130L134.2 138.4L143 134',1.3)}
    {path('M151 116L100 42H40',1,gray)}{label(70,32,'0.20 m')}
    {circle(134.2,138.4,4,paper,red,1.8)}
    {arrow(245,58,333,124,motion)}{label(338,78,'2 m/s',motion)}
    {path('M50 85V133H114',1,gray,'none','4 3')}{label(37,116,'3',gray)}{label(79,153,'4',gray)}
    {path('M203 190L227 158H389',1,red)}
    {label(309,182,'Static 0.15',red)}{label(309,205,'Kinetic 0.12',red)}
    {label(88,205,'Entry',gray)}{path('M88 184L130 144',1,gray)}
  </>),
  'problem-4': drawing("The rim and a moving belt",
    "A wheel with radius 0.20 m spins clockwise at 10 rad/s while its center travels right at 2.0 m/s. The belt runs right at 1.0 m/s. The contact point is marked without a slip arrow.", 248, <>
    {rect(26,180,366,27,wash,ink,13.5)}{hub(40,193.5,10)}{hub(378,193.5,10)}
    {circle(179,103,77,wash)}{circle(179,103,62,paper)}
    {path('M179 26V180 M102 103H256',1.4,gray)}
    {hub(179,103,13)}{circle(179,180,4.8,paper,red,2)}
    {arrow(197,103,369,103,motion)}{label(330,89,'2.0 m/s',motion)}
    {arrow(201,194,287,194,motion)}{label(244,231,'1.0 m/s',motion)}
    {path('M228 22A94 94 0 0 1 271 78',2,motion,'none','6 4')}{path('M264 68L271 78L273 66Z',1,motion,motion)}
    {label(327,42,'10 rad/s',motion)}
    {path('M172 26H59V103H94 M56 35L59 26L62 35 M56 94L59 103L62 94',1,gray)}{label(59,71,'0.20 m',gray)}
  </>),
  'assignment': drawing("Two routes for the same cord",
    "Two side views show the same spool on a fixed floor. In each, an identical horizontal pull acts to the right, tangent to the small hub of radius 0.080 m. The cord leaves above the axle on the left and below it on the right. The rolling radius is 0.20 m.", 240, <>
    {label(97,25,'Top tangent')}{label(307,25,'Bottom tangent')}
    {path('M10 185H410',2)}{hatch(11,186,398,9,13)}
    {[92,300].map(x=><g key={x}>
      {circle(x,114,71,wash)}{circle(x,114,61,paper)}{circle(x,114,28.4,wash,ink,2)}
      {axis(x-77,114,x+77,114)}{axis(x,38,x,177)}{circle(x,114,5,paper,ink,1.8)}
    </g>)}
    {arrow(92,85.6,194,85.6)}{arrow(300,142.4,402,142.4)}
    {circle(92,85.6,3,red,red)}{circle(300,142.4,3,red,red)}
    {label(109,222,'Hub 0.080 m',gray)}{label(308,222,'Rim 0.20 m',gray)}
  </>),
} satisfies Figures
