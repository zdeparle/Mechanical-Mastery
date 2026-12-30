import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Plate aligned with the stream",
    "The plate planform measures 0.30 m along the stream and 0.40 m across. A separate edge view shows that the upper and lower faces see the same flow.",222,<>
    {rect(96,45,114,152)}
    {span(96,210,33,42,'0.30 m')}
    {path('M213 45H237 M213 197H237 M231 45V197 M228 53L231 45L234 53M228 189L231 197L234 189',1,gray)}
    <g transform="translate(249 121) rotate(-90)">{label(0,0,'0.40 m')}</g>
    {[66,102,138,174].map(y=><g key={y}>{arrow(17,y,80,y,motion,true)}</g>)}
    {label(153,126,'Plan')}
    {rect(286,117,115,8,ink,ink)}
    {[94,147].map(y=><g key={y}>{arrow(289,y,398,y,motion,true)}</g>)}
    {label(342,66,'Edge view',gray)}
  </>),
  3:drawing("Velocity and static pressure in the wake",
    "The central strip of width 0.08 m has speed 15 m/s and pressure 6 Pa below upstream. The adjoining bands have a combined width of 0.12 m at 18 m/s with recovered pressure. Their split is schematic. The outer speed is 20 m/s.",235,<>
    {rect(31,53,160,39,paper,gray)}
    {rect(31,92,160,53,wash,inside)}
    {rect(31,145,160,39,paper,gray)}
    {[31,73,118.5,165,206].map((y,i)=><g key={y}>
      {arrow(48,y,[173,160.5,141.75,160.5,173][i],y,motion,true)}
    </g>)}
    {label(213,34,'20 m/s upstream',motion,'start')}
    {label(217,81,'18 m/s · Δp = 0',ink,'start',15)}
    {label(217,116,'15 m/s · −6 Pa',inside,'start',15)}
    {label(217,137,'0.08 m',inside,'start',15)}
    {label(217,166,'18 m/s · Δp = 0',ink,'start',15)}
    {path('M193 72H202V165H193 M202 165V199H211',1,gray,'none','4 4')}
    {label(216,204,'0.12 m combined',ink,'start',15)}
    {label(104,229,'Split schematic',gray,'middle',14)}
  </>),
  5:drawing("Two balance directions and a zero error",
    "The true chord is horizontal at zero incidence. The balance reports +0.5 N along it and +20 N along its upward normal. A separate dashed ray indicates the angle used in reduction, 0.5 degrees too large. The error is exaggerated.",198,<>
    {path('M42 104C43 81 147 76 260 94L360 104Q166 113 97 115Q42 116 42 104Z',1.5,ink,wash)}
    {axis(30,104,392,104)}
    {circle(112,104,4)}
    {arrow(112,98,112,19)}{arrow(119,104,235,104)}
    {label(124,34,'+20 N',red,'start')}{label(173,66,'+0.5 N',red)}
    {path('M42 104L364 163',1.65,inside,'none','6 4')}
    {path('M310 104A268 268 0 0 1 305.6 152.3',1.3,gray)}
    {label(317,137,'+0.5°',inside,'start')}
    {label(150,183,'Zero error enlarged · NTS',gray,'middle',14)}
  </>),
  8:drawing("Balance datum and center-of-gravity range",
    "The chord fraction h increases aft from the leading edge. The balance is at 0.23. An enlarged scale identifies the allowed center-of-gravity interval from 0.29 through 0.33. No stability boundary is drawn.",211,<>
    {path('M40 64C41 37 115 28 216 42L380 64C292 65 85 76 50 70Q40 69 40 64Z',1.5,ink,wash)}
    {axis(25,64,397,64)}
    {path('M118.2 38V84',1.6,inside)}{rect(138.6,47,13.6,18,paper,red)}
    {label(42,31,'LE')}{label(380,46,'TE')}
    {path('M108 87L52 115M163 87L355 112',1,gray,'none','4 4')}
    {label(244,27,'h increases aft',gray)}
    {path('M50 151H375',1.6)}
    {path('M90 144V158',2,inside)}
    {path('M240 151H340M240 145V157M340 145V157',3,red)}
    {label(90,135,'Balance',inside)}{label(290,135,'CG',red)}
    {label(90,182,'0.23',inside)}{label(240,182,'0.29',red)}{label(340,182,'0.33',red)}
  </>),
  9:drawing("Pressure jump over two panels",
    "The lower-minus-upper pressure coefficient is 1.20 over the first 30 percent of chord and 0.40 over the remainder. The leading edge is at ξ = 0 and the trailing edge at ξ = 1.",181,<>
    {arrow(68,137,400,137,ink,true,1.4)}{arrow(68,137,68,11,ink,true,1.4)}
    {path('M68 41H158 M158 105H368',2.5,inside)}
    {path('M158 41V143M68 105H158M368 105V143',1,gray,'none','4 4')}
    {label(56,46,'1.20',ink,'end')}{label(56,110,'0.40',ink,'end')}
    {label(85,24,'ΔCₚ',inside,'start')}
    {label(68,164,'0')}{label(158,164,'0.30')}{label(368,164,'1.00')}
    {label(371,91,'x/c')}
  </>),
  11:drawing("Cylinder taps and angular interval",
    "The upstream stagnation tap is at the left of the cylinder. The second tap lies somewhere along a quarter of the surface measured from it. The marked upper sector represents either symmetric side of this ideal flow.",223,<>
    {circle(227,115,78,wash)}
    {axis(129,115,331,115)}{axis(227,19,227,206)}
    {path('M149 115A78 78 0 0 1 227 37',4,inside)}
    {circle(149,115,5,red,red)}
    {label(128,103,'0°',ink,'end')}{label(241,31,'90°',ink,'start')}
    {arrow(24,115,122,115,motion,true)}
    {label(78,92,'Stream',motion)}
    {path('M177 57L141 35H123',1,inside)}
    {label(119,40,'Tap sector',inside,'end',15)}
    {path('M151 124L113 175H102',1,red)}
    {label(101,193,'Stagnation',red)}
    {label(311,177,'Δp = −288 Pa',ink,'start',15)}
  </>),
  13:drawing("Survey circle in the fluid",
    "A circular survey contour of radius 0.20 m encloses an excluded cylinder. The arrow follows the positive counterclockwise orientation. It sets the tangent direction for reporting velocity.",210,<>
    {circle(185,106,88,paper,inside,1.8)}
    {circle(185,106,39,wash,ink)}
    {path('M185 106L247.23 168.23',1.1)}
    {circle(185,106,2.5,ink)}
    {arrow(226,147,247.23,168.23,ink,false,1.35)}
    {label(264,176,'0.20 m',ink,'start')}
    {arrow(273,119,273,72,inside,true)}
    {label(285,78,'+ tangent',inside,'start',15)}
    {path('M162 100H62',1,gray)}
    {label(57,88,'Excluded',gray)}{label(57,122,'body',gray)}
  </>),
  14:drawing("Two boundary-layer edge stations",
    "Station 2 is 0.08 m downstream of station 1 on the outer edge. The local speeds are 32 and 28 m/s respectively. Height change is negligible. No pressure values are shown.",174,<>
    {hatch(25,138,370,10)}
    {path('M22 93H400',1,gray,'none','6 4')}
    {circle(82,93,4,ink)}{circle(255,93,4,ink)}
    {arrow(90,93,202,93,motion,true)}{arrow(263,93,361,93,motion,true)}
    {label(148,77,'32 m/s',motion)}{label(316,77,'28 m/s',motion)}
    {span(82,255,35,87,'0.08 m')}
    {label(82,122,'1')}{label(255,122,'2')}
    {label(362,125,'Wall',gray)}
  </>),
  16:drawing("Measured velocity ratio across the wake",
    "The speed ratio is 0.8 at y = 0 and rises linearly to 1 at both ±0.05 m. The flow outside this interval retains ratio 1. The vertical scale shows the measured range only.",189,<>
    {arrow(51,142,400,142,ink,true,1.4)}{arrow(51,142,51,12,ink,true,1.4)}
    {label(66,24,'u/U',ink,'start')}
    {path('M51 44H398M51 120H224M110 44V148 M224 120V148 M338 44V148',1,gray,'none','4 4')}
    {path('M57 44H110L224 120L338 44H394',2.2,inside)}
    {label(40,49,'1',ink,'end')}{label(40,125,'0.8',ink,'end')}
    {label(110,169,'−0.05')}{label(224,169,'0')}{label(338,169,'+0.05')}
    {label(392,130,'y (m)',ink,'end',15)}
  </>),
  17:drawing("Rectangular tunnel wing in plan",
    "The rectangular wing spans 1.80 m across the stream. Its chord is 0.30 m in the flow direction. The sketch is a planform without an inferred lift distribution.",172,<>
    {rect(31,84,306,51)}
    {[61,122,184,246,307].map(x=><g key={x}>{arrow(x,13,x,70,motion,true)}</g>)}
    {span(31,337,159,138,'1.80 m')}
    {path('M343 84H379 M343 135H379M372 84V135 M369 92L372 84L375 92 M369 127L372 135L375 127',1,gray)}
    {label(372,114,'0.30 m',ink,'middle',15)}
  </>),
  20:drawing("Balance observations during a drag run",
    "The unloaded readings are +0.08 N at 0 s and +0.20 N at 60 s. The 1.45 N loaded reading comes at 20 s. Event times are to scale. Vertical position identifies the test condition, not force.",182,<>
    {arrow(56,92,401,92,ink,true,1.3)}
    {[56,153,347].map((x,i)=><g key={x}>
      {path(`M${x} 92V${i===1?127:58}`,1.3,i===1?red:inside)}
      {circle(x,92,4,i===1?red:inside,i===1?red:inside)}
      {label(x,i===1?82:115,['0 s','20 s','60 s'][i])}
    </g>)}
    {label(56,48,'+0.08 N',inside)}{label(347,48,'+0.20 N',inside)}
    {label(202,24,'Unloaded',inside)}
    {label(153,148,'1.45 N',red)}
    {label(220,148,'Loaded',gray,'start',15)}
  </>),
} satisfies Record<number,Drawing>
