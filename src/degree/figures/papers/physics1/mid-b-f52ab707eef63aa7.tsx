import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, coil, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)

export default {
  2:drawing("Simultaneous launch and release",
    "The target starts 12 m right and 8 m above the launch point. Its initial velocity is leftward. The projectile launches at 45° from floor level. Its speed is unknown.", 255, <>
    {hatch(27,199,367,12)}{path('M71 199H311V39H71V199',1.2,gray,'none','5 5')}{span(71,311,240,212,'12 m')}{height(363,39,199,320,'8 m')}
    {arrow(71,199,162,108,motion)}{arrow(303,39,217,39,motion)}{circle(71,199,5,ink)}{circle(311,39,7,ink)}{path('M125 199A54 54 0 0 0 109.184 160.816',1.3,inside)}
    {label(146,173,'45°',inside)}{label(257,24,'4.00 m/s',motion)}{label(282,70,'Target')}{label(49,179,'O')}{label(187,115,'v?',motion)}
  </>),
  3:drawing("Blocks on opposite slopes",
    "A 4 kg block A rests on a 30° plane to the left of the peak. Block B, 3 kg, rests on the 60° plane to the right. The same rope follows the slopes and passes over the fixed pulley.", 247, <>
    {path('M19.905 212L252 78L329.365 212Z',1.8,ink,wash)}{circle(252,78,24,wash)}{path('M110.096 132.215L240 57.215A24 24 0 0 1 272.785 66L322.785 152.603',2.5,inside)}{node(252,78)}
    <g transform="translate(252 78) rotate(-30)">{rect(-180,-48,60,48,paper,ink,3)}</g>
    <g transform="translate(252 78) rotate(60)">{rect(67,-48,57,48,paper,ink,3)}</g>
    {path('M81.905 212A62 62 0 0 0 73.599 181 M267.365 212A62 62 0 0 1 298.365 158.306',1.2,gray)}
    {label(110,138,'A')}{label(321,154,'B')}{label(100,72,'4 kg')}{label(364,102,'3 kg')}{label(103,194,'30°',inside)}{label(240,177,'60°',inside)}
  </>),
  6:drawing("The instant of switch-on",
    "A particle at x = 0 is attached to a relaxed spring on its left. At the indicated instant a constant force F begins pulling right. The guide is smooth.", 156, <>
    {hatch(31,21,15,87)}{coil(46,65,228,7,12)}{circle(242,65,14,wash)}{arrow(257,65,369,65)}{path('M39 80H390',1.8)}{axis(242,86,242,111)}
    {label(119,35,'k')}{label(314,48,'F',red)}{label(242,131,'x = 0')}{label(116,112,'Relaxed',gray)}
  </>),
  7:drawing("Velocities around impact",
    "The same 1.00 kg block has velocity 3.00 m/s down before a contact lasting 0.100 s and 2.00 m/s up afterward. The two views use one inertial frame.", 195, <>
    {[95,303].map(x=><g key={x}>{hatch(x-68,131,143,13)}{rect(x-44,75,88,56,wash,ink,3)}{label(x,108,'1.00 kg')}</g>)}
    {arrow(95,14,95,74,motion)}{arrow(303,74,303,34,motion)}
    {label(148,38,'3.00 m/s',motion)}{label(353,57,'2.00 m/s',motion)}{label(74,177,'Before')}{label(204,177,'0.100 s',gray)}{label(342,177,'After')}
  </>),
  8:drawing("Ball and rising platform",
    "The ball has components 8 m/s up and 5 m/s east relative to the platform. The separate platform velocity is 3 m/s upward in the ground frame.", 211, <>
    {rect(53,144,306,18,wash)}{path('M65 110V181 M342 110V181',1.5,gray)}{arrow(128,134,128,22,motion)}{arrow(128,134,198,134,motion)}{circle(128,134,9,ink)}
    {arrow(306,143,306,101,motion)}{label(88,76,'8 m/s',motion)}{label(180,120,'5 m/s E',motion)}{label(227,46,'Ball relative',gray)}{label(227,67,'to platform',gray)}
    {label(349,102,'3 m/s',motion)}{label(209,193,'Platform')}
  </>),
  9:drawing("Sensor in a moving cable",
    "A uniform 4.00 kg cable is pulled outward at both ends. The left end has 8.00 N, the right end 20.0 N. The sensor crosses the cable one quarter of its length from the left.", 167, <>
    {rect(95,68,220,10,wash,ink,5)}{rect(143,58,14,30,paper,inside,2)}{axis(150,21,150,102)}{arrow(95,73,24,73)}{arrow(315,73,392,73)}
    {label(52,57,'8.00 N',red)}{label(358,57,'20.0 N',red)}{label(150,23,'Sensor',inside)}{label(243,52,'4.00 kg')}{span(95,150,114,91,'L/4')}{span(95,315,149,120,'L')}
  </>),
  10:drawing("A bob on a taut string",
    "The upper end is fixed on the vertical axis of a horizontal circle. A straight 1.25 m string runs from the axis down to the 0.400 kg bob. Its angle to vertical varies.", 259, <>
    {hatch(172,12,76,15)}{axis(210,27,210,234)}{path('M70 198A140 26 0 1 0 350 198A140 26 0 1 0 70 198Z',1.4,gray,'none','5 4')}{path('M210 27L350 198',2.6)}{node(210,27)}{circle(350,198,11,wash)}
    {path('M210 94A67 67 0 0 0 252.446 78.84',1.2,inside)}
    {label(243,117,'θ',inside)}{label(314,105,'1.25 m')}{label(109,68,'T ≤ 8.00 N')}{label(177,245,'Horizontal orbit',gray)}{label(349,236,'0.400 kg')}
  </>),
  11:drawing("Positive traversal in the plane",
    "The circle of radius R is centered at the origin. Positive x is to the right, positive y is up and the prescribed traversal is counterclockwise.", 234, <>
    {arrow(66,118,350,118,gray,true,1.35)}{arrow(205,214,205,14,gray,true,1.35)}{circle(205,118,81,'none')}{path('M205 118L147.724 175.276',1.5,inside)}{path('M283.24 97.035A81 81 0 0 0 245.5 47.852',2,motion)}{path('M245.5 47.852L258 48.4L253 57Z',1,motion,motion)}
    {label(366,124,'x',gray)}{label(221,24,'y',gray)}{label(218,138,'O')}{label(164,141,'R',inside)}{label(310,58,'CCW',motion)}
  </>),
  12:drawing("Two pucks and one release",
    "The two pucks move east together at 4 m/s in the first record. In the second the 1 kg puck moves north at 6 m/s in the same lab frame. The 3 kg puck has unknown velocity. Positions are illustrative.", 201, <>
    {path('M213 17V181',1,gray,'none','4 4')}{circle(61,103,18,wash)}{circle(104,103,25,wash)}{arrow(134,103,190,103,motion)}
    {circle(260,112,18,wash)}{circle(358,112,25,wash)}{arrow(260,91,260,7,motion)}
    {label(57,147,'1 kg')}{label(112,147,'3 kg')}{label(260,156,'1 kg')}{label(360,156,'3 kg')}{label(159,84,'4 m/s E',motion)}{label(310,40,'6 m/s N',motion)}
    {label(104,183,'Before')}{label(311,183,'After')}
  </>),
} satisfies Record<number,Drawing>
