import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, hatch, support, coil, type Drawing} from '../../Ink'

const damper=(a:number,x:number,b:number)=><g transform={'translate('+(a+b)/2+' '+x+')'}>{path('M'+(a-b)/2+' 0H-17V-11H16 M-17 0V11H16',1.7)}{path('M3 -8V8M3 0H'+(b-a)/2,2)}</g>
const mount=(x:number,y:number,h:number)=><g transform={'translate('+x+' '+y+') rotate(90)'}>{coil(0,42,h,5,10)}{damper(0,-42,h)}</g>
const imbalance=(x:number,y:number)=><g>{circle(x,y,38,paper)}{path('M'+x+' '+y+'l21 -21',2,inside)}{circle(x,y,4,wash)}{circle(x+21,y-21,6,inside,inside)}</g>

export default {
  2:drawing("Two carriages and three springs",
    "From left to right the translating masses are 2 and 1 kg, coupled by the 120 N/m spring. Their outer springs attach to separate fixed walls.", 169, <>
    {hatch(11,42,12,89)}{hatch(397,42,12,89)}
    {rect(103,63,54,48,wash)}{rect(263,63,54,48,wash)}
    {coil(23,87,103,4)}{coil(157,87,263,5,11,inside)}{coil(317,87,397,4)}
    {label(130,93,'2 kg')}{label(290,93,'1 kg')}
    {label(64,38,'400 N/m')}{label(210,38,'120 N/m',inside)}{label(357,38,'200 N/m')}
    {path('M71 112H346',1.6)}{label(211,146,'Horizontal guide',gray)}
  </>),
  5:drawing("Assembled spring and mass pair",
    "A primary mass M connects to a wall through its own spring. The absorber m attaches only to M. Its mass ratio is 0.10. Both separate tunings are given as 50 rad/s.", 173, <>
    {hatch(20,56,13,80)}{coil(33,94,152,6)}{rect(152,59,76,70,wash)}
    {coil(228,94,329,5,10,inside)}{rect(329,70,60,48,paper,inside)}
    {label(190,101,'M')}{label(359,100,'m',inside)}
    {label(99,24,'50 rad/s')}{label(285,24,'50 rad/s',inside)}{label(99,46,'Isolated',gray)}{label(285,46,'Isolated',gray)}
    {label(157,157,'m / M = 0.10')}{label(354,157,'Absorber',inside)}
  </>),
  7:drawing("Clamp and free tip",
    "The undeformed beam starts at a clamp at x = 0 and extends right to a free tip at x = L. No bending shape is proposed.", 149, <>
    {hatch(42,16,22,91)}{rect(64,54,290,14,wash)}
    {axis(64,61,390,61)}{label(111,40,'Clamp')}{label(344,40,'Free')}
    {label(82,131,'x = 0')}{label(353,131,'x = L')}
  </>),
  8:drawing("Two mass configurations",
    "The same carriage translates with and then without a rigidly attached 1.60 kg fixture. Both tests preserve spring stiffness k. Damper coefficients may differ.", 224, <>
    {[85,175].map((y,i)=><g key={y}>{hatch(28,y-30,13,60)}{coil(41,y-13,193)}{damper(41,y+16,193)}{rect(193,y-24,115,48,wash)}{label(251,y+6,'Carriage')}{label(58,y-32,'k')}{label(157,y+35,i?'c₂':'c₁')}</g>)}
    {rect(205,23,92,38,paper,inside)}{label(251,48,'1.60 kg',inside)}
  </>),
  9:drawing("Samples on a uniform time grid",
    "At equal time intervals of 0.010 s, the two known positions are 2.0 and 3.0 mm. A vertical guide identifies the requested next instant without specifying its displacement.", 193, <>
    {path('M55 24V136H394',1.2,gray)}
    {[101,222,343].map((x,i)=><g key={x}>{axis(x,32,x,140)}{label(x,161,['j − 1','j','j + 1'][i])}</g>)}
    {circle(101,84,5,inside)}{circle(222,58,5,inside)}
    {label(101,66,'2.0 mm',inside)}{label(222,40,'3.0 mm',inside)}{label(27,141,'0')}
    {label(222,185,'Step 0.010 s',gray)}
  </>),
  12:drawing("A single period of forcing",
    "The force is 30 N in the first quarter of the phase interval from zero through 2π. It is zero for the remaining three quarters.", 187, <>
    {path('M62 28V141H390',1.3)}
    {path('M62 48H138 M138 141H366',2.6,red)}{path('M138 48V141 M366 48V141',1.1,gray,'none','4 5')}
    {label(31,54,'30 N',red)}{label(31,147,'0')}
    {label(62,168,'0')}{label(138,168,'π / 2')}{label(366,168,'2π')}{label(397,131,'θ')}
  </>),
  13:drawing("Vertical base excitation",
    "The mass rests on a spring and viscous damper in parallel above the moving foundation. Both reference arrows point up. Gravity acts downward. Only the base frequency is supplied.", 235, <>
    {rect(114,37,165,51,wash,ink,3)}{label(196,68,'Mass')}
    {mount(196,88,88)}{rect(81,176,234,17,wash)}
    {arrow(54,29,54,96,red)}{label(54,120,'g',red)}
    {arrow(301,89,301,22,motion)}{label(327,31,'x',motion)}
    {arrow(338,184,338,115,motion)}{label(363,127,'y',motion)}
    {label(201,221,'Base at 9.0 Hz',motion)}
  </>),
  15:drawing("Eccentric mass on a single support",
    "At one instant the unknown eccentric mass lies 20 mm from the shaft axis. The translating assembly has 10 kg moving mass, a 60 rad/s shaft speed and measured peak motion of 0.30 mm.", 235, <>
    {rect(105,22,201,105,wash,ink,4)}{imbalance(183,74)}{label(259,99,'10 kg')}
    {path('M194 63L220 36H237',1,inside)}{label(246,42,'20 mm',inside,'start')}
    {mount(205,127,79)}{hatch(93,206,225,14)}
    {label(55,80,'60 rad/s',motion)}{path('M98 74H144',1,motion)}{arrow(326,113,326,56,motion)}{label(363,142,'0.30 mm',motion)}
  </>),
  16:drawing("Original and replacement spans",
    "The same pin and roller idealization appears twice. The second span is 25% longer. Both undeformed members share one scale.", 214, <>
    {rect(44,49,259,10,wash)}{support(54,54)}{support(294,54,true)}
    {rect(44,142,320,10,wash)}{support(54,147)}{support(354,147,true)}
    {axis(294,86,294,164)}
    {label(175,30,'Mode 2 at 120 Hz')}{label(201,125,'25% longer')}{label(198,192,'Replacement')}
  </>),
  17:drawing("Force through one damped period",
    "A constant force begins at time zero and ends one damped period T later. The load is absent on either side of this interval. The dotted switch guides do not represent impulses.", 186, <>
    {path('M45 124H390M94 26V144',1.1,gray)}
    {path('M45 124H94 M94 52H289 M289 124H383',2.5,red)}
    {path('M94 52V124 M289 52V124',1.5,red,'none','4 4')}
    {label(70,58,'F',red)}{label(94,148,'0')}{label(385,145,'t')}
    {label(196,37,'Damped period',gray)}{label(289,149,'T')}{label(289,175,'Removal',gray)}
  </>),
  18:drawing("Two carriages on a free guide",
    "A spring k joins carriages m and 3m on a horizontal frictionless guide. No other attachment acts in the direction of the guide.", 165, <>
    {rect(61,55,78,49,wash,ink,3)}{rect(278,55,87,49,wash,ink,3)}
    {coil(139,79,278)}{label(209,45,'k')}{label(100,86,'m')}{label(321,86,'3m')}
    {path('M16 105H404',1.6)}{label(209,140,'Frictionless guide',gray)}
  </>),
  20:drawing("Harmonic forces at two points",
    "Two positive peak force arrows have the same sense, with lengths proportional to 15 and 20 N. The modal entries beneath the points are 1 and −0.40. A viscous link spans both moving points.", 205, <>
    {rect(65,94,80,46,wash)}{rect(275,94,80,46,wash)}
    {label(105,123,'1')}{label(315,123,'2')}
    {damper(145,117,275)}{label(210,94,'Damper',inside)}
    {arrow(64,35,118,35)}{arrow(272,35,344,35)}
    {label(101,66,'15 N',red)}{label(315,66,'20 N',red)}
    {label(105,174,'φ₁ = 1')}{label(315,174,'φ₂ = −0.40')}
  </>),
} satisfies Record<number,Drawing>
