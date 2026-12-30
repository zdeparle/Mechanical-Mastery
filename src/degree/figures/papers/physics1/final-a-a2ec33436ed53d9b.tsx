import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const bar=(d:string)=><g>{path(d,9)}{path(d,5,wash)}</g>
const wavelet=(x:number,y:number,lambda:number,amp:number)=>path(Array.from({length:161},(_,i)=>(i?'L':'M')+(x+i*lambda/100)+' '+(y-amp*Math.sin(i*Math.PI/50))).join(''),2,inside)

export default {
  1:drawing("Distributed mass along the arm",
    "In plan the arm runs from a vertical shaft to the free tip. The line-density plot shares its horizontal scale. At position r measured from the shaft the mass per length is proportional to r squared.", 238, <>
    {arrow(72,120,72,15,gray,true,1.3)}{arrow(72,120,380,120,gray,true,1.3)}{path('M72 120Q208 120 344 27',2,inside)}{path('M344 27V157',1,gray,'none','5 5')}{bar('M72 166H344')}{hub(72,166,12)}
    {label(56,25,'λ',gray)}{label(393,124,'r',gray)}{label(181,65,'λ = Cr²',inside)}{label(218,157,'1.60 kg')}{span(72,344,215,182,'0.500 m')}{label(53,201,'Shaft',gray)}
  </>),
  2:drawing("Pin, tip cable and hanging load",
    "A uniform horizontal arm is pinned at the left. Its tip cable rises to the wall at 30° above horizontal. A separate 180 N load hangs two thirds of the way across. The arm weighs 120 N.", 267, <>
    {hatch(47,12,17,192)}{bar('M64 181H334')}{path('M64 25.115L334 181',2.2)}{node(64,25.115)}{node(64,181)}{node(334,181)}
    {path('M244 181V222',1.8)}{rect(209,222,70,36,wash,ink,4)}{path('M251 181A83 83 0 0 1 262.12 139.5',1.25,inside)}
    {label(245,152,'30°',inside)}{label(244,246,'180 N')}{label(124,169,'Arm 120 N')}{label(105,40,'Cable',ink,'start')}{span(64,244,216,188,'2L/3')}
  </>),
  4:drawing("Two positions on a bound orbit",
    "A noncircular ellipse surrounds a fixed planet at one focus. The nearest and farthest locations are marked on the major axis. No spacecraft speeds are indicated.", 227, <>
    {axis(19,112,399,112)}{path('M41 112A169 91 0 1 0 379 112A169 91 0 1 0 41 112Z',1.8)}
    {circle(67.592,112,13,wash)}{circle(67.592,112,2,ink)}{circle(41,112,4,red,red)}{circle(379,112,4,red,red)}
    {label(51,30,'Nearest',red)}{label(364,30,'Farthest',red)}{label(119,142,'Planet')}
  </>),
  5:drawing("Disk at release",
    "A uniform solid disk rests against a fixed plane that rises to the right at 30° above horizontal. The radius R is measured from its center to the rim. No force arrows are drawn.", 230, <>
    {path('M42 201L322.592 39V201Z',1.65,ink,wash)}{circle(183,63.013,49,wash)}{path('M183 63.013H232',1.25,inside)}{circle(183,63.013,3,ink)}{path('M115 201A73 73 0 0 0 105.22 164.5',1.2,gray)}
    {label(210,53,'R',inside)}{label(137,181,'30°')}{label(125,30,'m')}
  </>),
  7:drawing("Ground route and wind components",
    "In plan the route from launch to marker runs 210 m north. The separate wind components are 6.00 m/s east and 2.00 m/s south. The drone’s 10.0 m/s airspeed has no assigned heading in this diagram.", 237, <>
    {arrow(83,186,83,44,motion)}{node(83,186)}{node(83,44)}{label(81,25,'Marker')}{label(83,218,'Launch')}{label(123,117,'210 m')}{label(52,111,'N',motion)}
    {arrow(236,88,374,88,motion)}{arrow(236,88,236,134,motion)}{label(294,29,'Wind',gray)}{label(304,71,'6.00 m/s E',motion)}{label(307,129,'2.00 m/s S',motion)}
    {label(277,199,'Airspeed 10.0 m/s')}
  </>),
  8:drawing("Two profiles at the marked x",
    "Both local traces slope down as x increases to the right. The upper example travels right and the lower one left. Vertical excursions are exaggerated equally. The traces are separated to show each contribution.", 223, <>
    {axis(154,19,154,183)}{path('M54 42.5L254 67.5 M54 131L254 171',2.25,inside)}{circle(154,55,4,inside,inside)}{circle(154,151,4,inside,inside)}
    {arrow(284,29,375,29,motion)}{arrow(375,120,284,120,motion)}
    {label(330,54,'Right',motion)}{label(331,79,'−0.025',inside)}{label(330,146,'Left',motion)}{label(329,172,'−0.040',inside)}{label(155,207,'Marked x',gray)}
  </>),
  9:drawing("Block riding a translating wedge",
    "The upper face rises 30° to the right. A block remains at one point on the face. The wedge travels parallel to a horizontal rail and positive x is rightward.", 247, <>
    {path('M33 182L310.128 22V182Z',1.6,ink,wash)}
    <g transform="translate(33 182) rotate(-30)">{rect(126,-42,65,42,paper,ink,3)}</g>
    {path('M114 182A81 81 0 0 0 103.148 141.5',1.2,gray)}{path('M20 187H389',2)}{arrow(272,217,357,217,gray,true,1.5)}{label(379,223,'+x',gray)}{label(140,158,'30°')}{label(91,216,'Travel line',gray)}
  </>),
  10:drawing("Two boundaries on the tube",
    "A tube of length L has a cap at the left end and an opening at the right end. Consecutive measured frequencies are 300 Hz and 420 Hz. No pressure or displacement pattern is given.", 175, <>
    {path('M345 57H52V117H345',7)}{axis(58,87,377,87)}{span(52,345,156,124,'L')}{label(53,28,'Closed')}{label(346,28,'Open')}{label(197,92,'300 Hz · 420 Hz')}
  </>),
  11:drawing("A level bend at the braking instant",
    "A vehicle moves tangent to a circular path at 12 m/s. The radius is 24 m. The speed is decreasing. The orientation in plan is illustrative.", 247, <>
    {path('M48.663 56.663A145 145 0 0 1 296 159',1.7)}{path('M151 159V14',1.2,gray,'none','4 4')}{path('M151 27H164V14',1.2,gray)}
    {circle(151,159,3,ink)}{circle(151,14,6,ink)}{arrow(158,14,273,14,motion)}{label(324,36,'12 m/s',motion)}{label(113,101,'24 m')}{label(151,183,'Center')}{label(204,219,'Speed falls at 4.50 m/s²',gray)}
  </>),
  12:drawing("Same drive on two rotors",
    "The ring concentrates its mass at the rim. The disk fills the circle uniformly. Each rotates about a fixed central axle normal to its face and has mass M and radius R.", 211, <>
    {circle(108,99,69,paper,ink,4)}{circle(310,99,69,wash)}{[108,310].map(x=><g key={x}>{path('M'+x+' 99h69',1.2,inside)}{node(x,99)}{label(x+37,89,'R',inside)}{label(x,137,'M')}</g>)}
    {label(108,198,'Ring')}{label(310,198,'Disk')}
  </>),
  13:drawing("The guide in coordinates",
    "The probe travels from the origin to the point (2, 1) m along a parabola that is horizontal at the origin. Both coordinate axes use the same length scale.", 209, <>
    {arrow(57,161,377,161,gray,true,1.3)}{arrow(57,161,57,13,gray,true,1.3)}{path('M57 161Q179 161 301 39',2.6,inside)}{node(57,161)}{node(301,39)}
    {label(43,182,'0')}{label(348,28,'(2, 1) m')}{label(362,190,'x (m)',gray)}{label(33,30,'y',gray)}{label(187,59,'Guide',inside)}
  </>),
  15:drawing("The two circular orbits",
    "The planet sits at the common center of the two circular paths. Orbit radii measured from that center are 7000 km and 14,000 km. No change of velocity or transfer path is shown.", 240, <>
    {circle(147,118,103,paper,inside,1.75)}{circle(147,118,51.5,paper,inside,1.75)}{circle(147,118,13,wash)}
    {path('M147 118H198.5L265 85H290 M147 118V221H261',1.2,gray)}{circle(147,118,2.5,ink)}{label(299,91,'7000 km',ink,'start')}{label(268,226,'14,000 km',ink,'start')}
  </>),
  17:drawing("String profile at one instant",
    "A transverse sinusoid has 6.00 mm between its highest and lowest positions. The horizontal scale is unspecified. The temporal frequency is 50.0 Hz.", 179, <>
    {axis(26,88,371,88)}{wavelet(36,88,177,48)}{height(355,40,136,257.25,'6.00 mm')}{path('M168.75 136H257.25',1,gray)}{label(128,24,'50.0 Hz')}{label(182,166,'Horizontal scale omitted',gray)}
  </>),
} satisfies Record<number,Drawing>
