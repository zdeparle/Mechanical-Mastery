import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, support, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const bar=(d:string)=><g>{path(d,9)}{path(d,5,wash)}</g>
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>
const orbit=(x:number,y:number,a:number,b:number,color=ink)=>path('M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 0 '+(2*a)+' 0a'+a+' '+b+' 0 1 0 '+(-2*a)+' 0Z',1.6,color)
const gauge=(x:number,y:number,a:number)=> <g transform={'translate('+x+' '+y+') rotate('+(-a)+')'}>{rect(30,-10,47,20,paper,inside,3)}{path('M35 -8V-6H72V-2H35V2H72V6H35V8',1.3,inside)}</g>
const fixed=(y:number,x=56)=> <g>{hatch(x-16,y-48,16,80)}{path('M'+x+' '+(y-48)+'v80',2.4)}</g>
const steel=(x:number,y:number,b:number,h:number)=> <g>{rect(x,y-h/2,b-x,h,wash)}{axis(x-5,y,b+5,y)}</g>

export default {
  1:drawing("Stop beneath the whole span",
    "A straight beam on level end supports lies above a horizontal stop that extends across the entire span. The lower line is a schematic elevation of the obstruction. No deflected shape is shown.", 157, <>
    {beam(49,371,51)}{support(49,51)}{support(371,51,true)}{hatch(49,103,322,15)}
    {label(210,26,'Supports at equal level')}{label(210,142,'Obstruction',gray)}
  </>),
  2:drawing("Off-center force and tip prop",
    "With the beam undeformed the 3 mm gap lies below its tip at 1.5 m. The applied force is 4 kN at 1.0 m from the fixed end. The clearance is drawn enlarged.", 229, <>
    {fixed(107,57)}{rect(57,90,264,14,wash)}{arrow(233,23,233,89)}{label(272,47,'4 kN',red)}
    {rect(291,163,60,25,wash)}{hatch(274,188,94,13)}{path('M323 104H350',1,gray)}{height(378,104,163,351,'3 mm')}
    {span(57,233,69,89,'1.0 m')}{span(57,321,143,107,'1.5 m')}{label(131,196,'Gap enlarged',gray)}
  </>),
  3:drawing("Clevis viewed along the joint",
    "A 20 mm pin passes through a 4 mm left cheek, the central lug and an 8 mm right cheek. The thinner cheek carries 40% of the 36 kN load. The central lug thickness is illustrative.", 244, <>
    {rect(124,48,20,139,wash)}{rect(144,81,74,122,paper)}{rect(218,48,40,139,wash)}
    {rect(100,81,187,100,paper,inside,4)}{axis(77,131,312,131)}
    {path('M124 81V181 M144 81V181 M218 81V181 M258 81V181',1.15,gray,'none','4 4')}
    {height(354,81,181,291,'20 mm')}{path('M78 54L134 72 M273 37L239 62',1,gray)}
    {label(57,37,'4 mm')}{label(289,28,'8 mm')}{label(56,162,'40%',inside)}{path('M78 158L132 141',1.15,inside)}
    {arrow(181,204,181,234)}{label(233,229,'36 kN',red)}{label(187,135,'Pin',inside)}
  </>),
  4:drawing("Principal direction in the plane",
    "A line through the point runs 15° clockwise from +x. It represents the normal direction associated with the larger principal stress. No resolved stress arrows are shown.", 195, <>
    {arrow(43,86,371,86,gray,true,1.3)}{arrow(183,161,183,18,gray,true,1.3)}{path('M55 51.703L354 131.819',2.25,inside)}{node(183,86)}
    {path('M287 86A104 104 0 0 1 283.456 112.917',1.4,gray)}{label(316,108,'15°')}{label(391,91,'+x',gray)}{label(165,26,'y',gray)}
    {label(249,172,'Principal normal',inside)}{path('M283 152L299 117',1.1,inside)}
  </>),
  5:drawing("Four strain readings before correction",
    "The 0° and 90° grids read +260 and −40 microstrain. The +45° and −45° grids read +350 and −50 microstrain. Separate symbols show orientations only.", 237, <>
    {axis(68,130,341,130)}{axis(140,22,140,213)}
    {gauge(140,130,0)}{gauge(140,130,45)}{gauge(140,130,90)}{gauge(140,130,-45)}
    {label(87,39,'90° −40 με')}{label(266,54,'+45° +350 με')}{label(301,114,'0° +260 με')}{label(269,197,'−45° −50 με')}{label(357,135,'x',gray)}
  </>),
  6:drawing("Two zones between gauge marks",
    "The gauge spans 75 mm. A 15 mm segment has the higher mean strain. The segment’s location at left is illustrative. Both arrows denote only the shared translation, 0.30 mm to the right.", 202, <>
    {rect(43,92,60,34,wash)}{rect(103,92,240,34,paper)}{path('M43 81V136 M343 81V136',1.8)}
    {arrow(43,51,86,51,motion)}{arrow(343,51,386,51,motion)}{label(212,31,'Rigid shift 0.30 mm',motion)}
    {label(80,79,'2200 με',inside)}{label(232,81,'450 με')}{span(43,103,157,130,'15 mm')}{span(43,343,187,157,'75 mm')}
  </>),
  7:drawing("Two directions on the barrel",
    "The shell’s axial direction is along the cylinder. The hoop direction runs around the circumference. The internal pressure difference is 2 MPa. The 15 MPa shear acts in the wall plane. No torque sense is assigned.", 221, <>
    {path('M100 53H306A30 63 0 0 1 306 179H100A30 63 0 1 1 100 53Z',1.8,ink,wash)}
    {orbit(100,116,30,63)}{path('M261 53A30 63 0 0 1 261 179',2.3,inside)}{path('M148 121H237',2.25,inside)}{label(191,109,'Axial',inside)}
    {label(288,31,'Hoop',inside)}{path('M285 39L271 57',1,inside)}
    {label(96,207,'Δp = 2 MPa')}{label(292,207,'Shear 15 MPa')}
  </>),
  9:drawing("Stress components at the point",
    "The positive x and y faces have tensile normal stresses of 150 MPa and 50 MPa respectively. The positive x face has 50 MPa shear toward positive y with complementary shear on the adjacent face. Arrows identify directions only.", 274, <>
    {rect(154,80,112,112,wash)}
    {arrow(266,136,340,136)}{arrow(154,136,80,136)}{arrow(210,80,210,20)}{arrow(210,192,210,252)}
    {arrow(283,170,283,102,inside)}{arrow(137,102,137,170,inside)}{arrow(176,63,244,63,inside)}{arrow(244,209,176,209,inside)}
    {label(353,159,'150 MPa',red)}{label(258,33,'50 MPa',red)}{label(343,86,'τ = 50 MPa',inside)}{cartAxes(61,235)}
  </>),
  11:drawing("Preloaded bars and translating plate",
    "Two bars connect a fixed left frame to one translating plate. Initial force is positive in A and negative in B. The new 12 kN load acts to increase bar length. The rotational guide is omitted.", 223, <>
    {hatch(42,32,21,156)}{steel(63,66,286,14)}{steel(63,155,286,14)}{rect(286,32,18,156,wash)}{arrow(304,110,393,110)}
    {label(175,43,'A · 18 kN/mm')}{label(175,92,'Initial +2.5 kN',inside)}{label(175,137,'B · 42 kN/mm')}{label(173,184,'Initial −2.5 kN',inside)}{label(350,96,'12 kN',red)}
  </>),
  12:drawing("Reference height and settled roller",
    "The fixed pin center is on the original horizontal datum. The roller at x = 1.2 m is 2 mm below that line. Settlement is exaggerated and the bent beam shape is omitted.", 203, <>
    {axis(32,64,384,64)}{support(61,64)}{support(304,104,true)}{height(367,64,104,310,'2 mm')}
    {label(59,41,'Pin')}{label(302,158,'Roller')}{label(211,43,'Original datum',gray)}
    {span(61,304,185,164,'1.2 m')}{path('M61 95V163',1,gray)}{label(169,123,'Drop NTS',gray)}
  </>),
  15:drawing("Readings at opposite faces",
    "The rectangle is 30 mm wide and 60 mm deep. The upper longitudinal reading is −54 MPa and the lower one +18 MPa. A dashed line marks the horizontal centroidal axis, independent of the stress signs.", 251, <>
    {rect(114,37,88,176,wash)}{axis(86,125,356,125)}{height(52,37,213,110,'60 mm')}{span(114,202,237,215,'30 mm')}
    {path('M166 37H247 M166 213H247',1.2,inside)}{label(303,43,'−54 MPa',inside)}{label(303,219,'+18 MPa',inside)}{label(306,112,'Centroid',gray)}
  </>),
  17:drawing("Web above the neutral axis",
    "The web rises 50 mm above the axis and is 8 mm thick. The centroid of the 1200 mm² flange is 58 mm above the axis. A point represents that centroid. The flange outline and lower section are omitted.", 264, <>
    {rect(182,66,24,150,wash)}{axis(28,216,385,216)}{circle(194,42,4,inside,inside)}{path('M200 42H239',1.2,inside)}
    {height(67,42,216,181,'58 mm')}{height(344,66,216,211,'50 mm')}{span(182,206,248,218,'8 mm')}
    {label(312,30,'Flange centroid',inside)}{label(311,53,'1200 mm²',inside)}{label(259,168,'Web')}{label(313,204,'Axis',gray)}
  </>),
  20:drawing("Brace acts in one bending mode",
    "Both views show a 2 m pin-ended column. Only the weak-axis view includes a midheight lateral brace. The effective length used for weak-axis bending is 1 m, compared with 2 m for strong-axis bending.", 259, <>
    {[113,304].map(x=><g key={x}>{bar('M'+x+' 61V205')}<g transform={'translate('+x+' 61) rotate(180)'}>{support(0,0)}</g>{support(x,205)}</g>)}
    <g transform="translate(113 133) rotate(-90)">{support(0,0,true)}</g>
    {height(58,61,133,99,'1 m')}{height(369,61,205,322,'2 m')}{label(102,25,'Weak')}{label(304,25,'Strong')}{label(181,139,'Brace',inside)}{label(206,248,'Effective lengths',gray)}
  </>),
} satisfies Record<number,Drawing>
