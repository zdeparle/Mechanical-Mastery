import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

export default {
  4:drawing("Velocity at a wake survey",
    "At y = 0 the measured speed is 0.7U. It increases linearly to U at y = ±0.10 m. Both outer regions have speed U = 20 m/s. The horizontal arrow lengths show speed, not spatial distance.", 231, <>
    {axis(99,10,99,202)}{axis(71,109,393,109)}{path('M309 19V199',1,gray,'none','5 4')}
    {[-1.4,-1,-.5,0,.5,1,1.4].map(s=><g key={s}>{arrow(99,109-60*s,99+210*Math.min(1,.70+.30*Math.abs(s)),109-60*s,green,true,1.6)}</g>)}
    {path('M309 19V49L246 109L309 169V199',1.7,green)}
    {label(56,54,'+0.10')}{label(56,174,'−0.10')}{label(73,115,'0')}{label(44,25,'y (m)')}
    {label(284,101,'0.7U',green)}{label(314,217,'U = 20 m/s',green)}
  </>),
  6:drawing("Sensor beneath two layers",
    "The sensor lies 21 m below the atmospheric surface. Fresh water at 1000 kg/m³ covers salt water at 1050 kg/m³. The depth of the interface is unknown and is shown schematically.", 225, <>
    {rect(75,33,232,155,paper,gray)}{rect(75,111,232,77,wash,green)}
    {path('M75 33H307',2,green)}{label(195,22,'Atmosphere',gray)}
    {label(194,76,'1000 kg/m³')}{label(194,144,'1050 kg/m³')}
    {circle(176,170,5,red,red)}{label(188,175,'210 kPa (g)',red,'start')}
    {path('M75 33H38V111H75 M307 33H359V170H300',1,gray)}
    {label(39,77,'?',red)}{label(359,109,'21 m')}{label(211,213,'Interface position NTS',gray)}
  </>),
  7:drawing("Suction flange above the reservoir",
    "An open tank at 91 kPa absolute feeds a rising suction line. The indicated flange lies above the free surface. The 1.60 m loss pertains only to the suction path. The elevation is unknown.", 210, <>
    {path('M26 94V183H205V94',1.7)}{path('M27 124H204V182H27Z',.8,green,wash)}
    {path('M88 161V53H318',10)}{path('M88 161V53H318',6,paper)}{path('M88 159V169',6,paper)}
    {rect(311,38,7,30,paper)}{circle(347,53,29,wash)}
    {path('M329 32L373 53L329 74Z',1.7,ink,paper)}
    {arrow(132,53,216,53,green)}
    {path('M204 124H267V54',1,gray,'none','4 4')}
    {label(215,28,'Flange',ink,'start')}{path('M275 23L310 40',1,gray)}
    {label(147,107,'91 kPa abs.')}{label(267,97,'Lift ?',red)}
    {label(317,152,'Loss 1.60 m')}{label(320,177,'NTS',gray)}
  </>),
  12:drawing("Two capillaries in series",
    "The 0.50 m section has a 4.0 mm bore. It joins a 0.25 m section with a 2.0 mm bore. The transverse scale is greatly enlarged. The direction along the series is left to right.", 187, <>
    {path('M42 64H258V80H366 M42 128H258V112H366',2.3)}
    {axis(16,96,145,96)}{arrow(60,96,123,96,green)}
    {span(42,258,40,58,'0.50 m')}{span(258,366,40,74,'0.25 m')}
    {label(177,103,'4.0 mm')}{label(315,102,'2.0 mm')}
    {label(210,158,'Transverse scale enlarged',gray)}
  </>),
  15:drawing("Opposed tangential outlets",
    "Looking along the axis from +z, the axial inlet is at the center. Both outlets are at radius 0.30 m. The right discharge points up and the left down, each with tangential speed 12 m/s.", 232, <>
    {path('M92 142V109H328V76',21)}{path('M92 142V109H328V76',17,wash)}
    {axis(42,109,382,109)}
    {circle(210,109,21,paper,ink,2)}{circle(210,109,11,paper,gray)}
    {arrow(92,124,92,192,green)}{arrow(328,94,328,26,green)}
    {label(109,184,'12 m/s',green,'start')}{label(310,39,'12 m/s',green,'end')}
    {span(210,328,161,124,'0.30 m')}
    {label(212,72,'Axial inlet')}{label(215,218,'View from +z · NTS',gray)}
  </>),
  17:drawing("Air over a water manometer",
    "The probe lines start at the same height. The left line senses stagnation pressure and the right static pressure. Each contains air above water. Water stands 24 mm higher on the right. The bend and column lengths are schematic.", 240, <>
    {path('M104 136V163Q104 218 162 218H258Q316 218 316 163V80H292V163Q292 194 258 194H162Q128 194 128 163V136Z',1.8,ink,wash)}
    {path('M104 46V136H128V46 M292 46V80H316V46',1.8)}
    {path('M128 136H210V80H292',1,gray)}
    {label(116,30,'Stagnation')}{label(304,30,'Static')}{label(74,92,'Air',gray)}{label(353,66,'Air',gray)}
    {label(210,114,'24 mm',red)}{label(211,211,'Water',green)}{label(362,203,'NTS',gray)}
  </>),
  19:drawing("Reference sections at a contraction",
    "The 60 mm section extends 6 m to the contraction. The 30 mm section extends 3 m beyond it. The 0.80 m/s speed belongs to the large section. The transverse dimensions are enlarged.", 205, <>
    {path('M42 58H258V76H366 M42 130H258V112H366',2.5)}
    {axis(19,94,388,94)}{arrow(66,94,204,94,green)}
    {span(42,258,39,51,'6 m')}{span(258,366,39,69,'3 m')}
    {label(140,84,'0.80 m/s',green)}{label(127,152,'60 mm')}{label(314,134,'30 mm')}
    {label(211,185,'Bores enlarged',gray)}
  </>),
  20:drawing("Branch requirements in a cooler",
    "The pump and common line carry total flow Q. The cooler splits into two branches with different loss laws and respective minimum flows of 0.90 and 0.70 L/s. They rejoin before the return.", 218, <>
    {path('M85 99H163V43H375V158H163V99M375 99H400V191H21V99H41',2)}
    {circle(63,99,22,wash)}{path('M49 84L81 99L49 114Z',1.4,ink,paper)}
    {circle(163,99,3,ink)}{circle(375,99,3,ink)}
    {arrow(95,99,142,99,green)}{label(118,82,'Q',green)}{label(62,64,'Pump')}
    {arrow(180,43,214,43,green)}{arrow(180,158,214,158,green)}
    {label(276,28,'Minimum 0.90 L/s')}{label(279,143,'Minimum 0.70 L/s')}
    {label(269,67,'8q₁²',inside)}{label(269,180,'18q₂²',inside)}{label(93,160,'Common 2Q²',gray)}
  </>),
} satisfies Record<number,Drawing>
