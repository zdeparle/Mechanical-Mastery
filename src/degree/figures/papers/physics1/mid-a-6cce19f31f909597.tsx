import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)

export default {
  2:drawing("The launcher at release",
    "The cart travels east at 3.00 m/s. At its muzzle the two relative velocity components point west and up. The landing ground is 4.90 m below the muzzle. The view leaves the landing place open.", 271, <>
    {hatch(21,221,209,15)}{path('M229 220L239 230L249 220 M266 136H394',1.5,gray)}{rect(283,97,103,19,wash)}{circle(304,126,10)}{circle(367,126,10)}{path('M286 97L237 62',13)}{path('M286 97L237 62',8,wash)}
    {arrow(236,62,180,62,motion)}{arrow(236,62,236,10.55,motion)}{circle(236,62,5,ink)}{arrow(301,77,322,77,motion)}{path('M53 62H112',1,gray,'none','5 4')}{height(53,62,221,97,'4.90 m')}
    {label(181,48,'8.00 m/s',motion)}{label(249,26,'7.35 m/s',motion,'start')}{label(313,62,'3.00 m/s E',motion)}
    {label(177,108,'Ball in cart',gray)}{label(177,132,'frame',gray)}{label(145,260,'Ground')}{label(331,165,'Cart track')}
  </>),
  3:drawing("Opposing drives on a smooth rail",
    "A 20 N force acts rightward on the 3 kg block. A 5 N force acts leftward on its 2 kg neighbor. The blocks meet on a flat frictionless track.", 146, <>
    {hatch(26,112,371,13)}{rect(130,37,93,75,wash)}{rect(223,37,71,75,paper)}{arrow(22,74,128,74)}{arrow(368,74,296,74)}
    {label(72,59,'20 N',red)}{label(332,59,'5 N',red)}{label(176,80,'3 kg')}{label(259,80,'2 kg')}
  </>),
  4:drawing("A radial cut through the bank",
    "The road rises toward the right, away from the center of the circle. A particle represents the vehicle. The angle θ is measured from horizontal. The 40 m radius runs horizontally in plan.", 193, <>
    {path('M42 137H369',1.2,gray,'none','5 4')}{path('M42 137L374 54L378 70L46 153Z',1.6,ink,wash)}
    {circle(239.09,75.358,12,paper,ink,2)}{circle(239.09,75.358,3,ink)}{path('M167 137A125 125 0 0 0 163.267 106.683',1.5,inside)}
    {label(182,132,'θ',inside)}{label(241,51,'Vehicle')}{label(85,23,'Inside')}{label(344,23,'Outside')}{label(95,54,'R = 40 m')}{label(289,126,'tan θ = 0.25')}{label(283,175,'μ = 0.35',gray)}
  </>),
  7:drawing("Instrument and module",
    "Initially the whole 5 kg assembly moves east at 2 m/s. The external tether pulls west during release. In the final ground-frame record only the 2 kg module has a known velocity, 2.5 m/s west. Positions are schematic.", 217, <>
    {rect(155,27,55,46,wash,ink,4)}{rect(210,23,88,54,paper,ink,4)}{path('M210 33V67',3,inside)}{arrow(310,54,370,54,motion)}
    {label(70,56,'Before',gray)}{label(224,56,'5 kg total')}{label(342,36,'2 m/s',motion)}
    {arrow(153,108,48,108)}{label(166,113,'Tether for 0.50 s',red,'start')}
    {rect(176,145,55,46,wash,ink,4)}{rect(292,141,88,54,paper,ink,4)}{arrow(169,168,94,168,motion)}
    {label(42,173,'After',gray)}{label(126,197,'2.5 m/s',motion)}{label(203,174,'2 kg')}{label(336,174,'Body')}
  </>),
  8:drawing("Carts in plan at the start",
    "East is right and north is up. A starts 12 m west of the crossing and travels east. B starts 3 m south and travels north. Both tracks continue beyond the crossing.", 232, <>
    {path('M26 79H376 M26 93H376 M293 22V213 M307 22V213',1.2,gray)}
    {axis(27,86,380,86)}{axis(300,22,300,215)}{span(60,300,36,75,'12 m')}{height(357,86,146,314,'3 m')}
    {circle(60,86,7,ink)}{circle(300,146,7,ink)}{arrow(69,86,121,86,motion)}{arrow(300,137,300,98,motion)}
    {label(60,120,'A')}{label(109,72,'4 m/s',motion)}{label(300,179,'B')}{label(261,132,'3 m/s',motion)}{label(111,195,'North up',gray)}
  </>),
  9:drawing("Moving pulley on the sled",
    "A sled on a 30° incline carries a pulley. The rope wraps under its downhill side. Both parallel spans rise up the incline, one to a fixed anchor and one to the winch. Lengths are illustrative.", 278, <>
    {path('M37 237L355.697 53V237Z',1.7,ink,wash)}
    <g transform="translate(37 237) rotate(-30)">{rect(78,-19,90,19,paper)}{rect(116,-51,14,32,wash)}{circle(123,-54,24,wash)}{path('M333 -30H123A24 24 0 0 1 123 -78H312',2.6,inside)}{node(123,-54)}{hatch(333,-40,13,23)}{hub(312,-63,15)}{arrow(201,-86,268,-86,motion)}</g>
    {path('M121 237A84 84 0 0 0 109.746 195',1.2,gray)}
    {label(144,221,'30°')}{label(206,192,'12 kg')}{label(131,48,'1.20 m/s²',motion)}{label(345,22,'Winch')}{path('M319 52L369 50',1,gray)}{label(380,73,'Anchor')}{label(265,261,'Smooth incline',gray)}
  </>),
  12:drawing("Before the gliders stick",
    "A 2 kg glider moves east at 6 m/s. A 3 kg glider moves north at 4 m/s. Dashed tracks meet at right angles. No combined velocity is shown.", 233, <>
    {axis(34,61,320,61)}{axis(243,24,243,213)}{circle(73,61,17,wash)}{circle(243,187,20,wash)}{arrow(94,61,211,61,motion)}{arrow(243,163,243,85,motion)}
    {label(72,101,'2 kg')}{label(146,45,'6 m/s E',motion)}{label(180,125,'4 m/s N',motion)}{label(297,194,'3 kg')}{path('M227 61V77H243',1.15,gray)}
  </>),
} satisfies Record<number,Drawing>
