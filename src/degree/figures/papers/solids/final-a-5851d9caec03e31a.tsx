import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, span, hatch, support, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const gauge=(x:number,y:number,a:number)=> <g transform={'translate('+x+' '+y+') rotate('+(-a)+')'}>{rect(30,-10,47,20,paper,inside,3)}{path('M35 -8V-6H72V-2H35V2H72V6H35V8',1.3,inside)}</g>
const fixed=(y:number,x=56)=> <g>{hatch(x-16,y-48,16,80)}{path('M'+x+' '+(y-48)+'v80',2.4)}</g>
const steel=(x:number,y:number,b:number,h:number)=> <g>{rect(x,y-h/2,b-x,h,wash)}{axis(x-5,y,b+5,y)}</g>

export default {
  1:drawing("Moment readings above the span",
    "The two simple supports are level. A couple is applied at the left station. The measured bending moment, plotted above the undeformed beam, falls linearly to zero at the right. The span is 2 m.", 238, <>
    {path('M78 30L344 107',2.3,inside)}{path('M78 107H344 M78 30V135 M344 107V135',1.2,gray,'none','4 4')}{node(78,30)}{node(344,107)}
    {label(158,25,'3 kN·m',inside)}{label(362,111,'0')}{label(232,95,'M',inside)}
    {beam(78,344,150)}{support(78,150)}{support(344,150,true)}{label(51,93,'Couple',red)}{path('M42 104L75 132',1,red)}
    {span(78,344,213,188,'2 m')}
  </>),
  2:drawing("Initial clearance below the tip",
    "The beam is clamped at the left. A stop beneath the free tip is separated from it by 0.80 mm in the initial state. The small gap is shown enlarged.", 180, <>
    {fixed(63,49)}{rect(49,41,252,17,wash)}{rect(270,111,53,24,wash)}{hatch(249,135,91,14)}
    {height(364,58,111,325,'0.80 mm')}{path('M299 58H324',1,gray)}{label(285,27,'Tip')}{label(223,127,'Stop')}{label(149,98,'Gap enlarged',gray)}
  </>),
  3:drawing("Oriented material plane",
    "At the cut, n points three units right and four up. The positive tangent s points four left and three up along the cut. Both vectors are scaled to equal length. No stress components are resolved.", 241, <>
    {path('M78 41L330 230',2.4,gray)}{arrow(206,137,278,41,ink,true)}{arrow(206,137,110,65,inside,true)}
    {path('M191.6 126.2L202.4 111.8L216.8 122.6',1.2,gray)}{node(206,137)}
    {label(336,31,'n (3, 4)/5')}{label(99,23,'s (−4, 3)/5',inside)}{cartAxes(66,199)}
  </>),
  4:drawing("Three grids with a negative diagonal",
    "The three grid directions are referenced to x. The +420 microstrain reading belongs to 0°, +370 to −45° and −80 to 90°. The small grid symbols are separated radially for clarity.", 242, <>
    {axis(69,124,346,124)}{axis(159,12,159,220)}{path('M159 124L236 201',1,gray,'none','5 4')}
    {gauge(159,124,0)}{gauge(159,124,-45)}{gauge(159,124,90)}
    {label(98,30,'90° −80 με')}{label(313,106,'0° +420 με')}{label(295,201,'−45° +370 με')}{label(362,129,'x',gray)}{label(179,28,'y',gray)}
  </>),
  6:drawing("Pressure vessel with external ties",
    "Two representative external ties run between end plates. The ties together carry 40% of the pressure end thrust. The separate 18 kN compressive load acts in the wall. The section is longitudinal and schematic.", 244, <>
    {rect(90,80,238,10,wash)}{rect(90,153,238,10,wash)}{rect(78,48,12,148,wash)}{rect(328,48,12,148,wash)}
    {path('M73 57H345 M73 187H345',3,inside)}{[80,327].map(x=><g key={x}>{rect(x-6,51,11,12,wash)}{rect(x-6,181,11,12,wash)}</g>)}
    {arrow(15,122,75,122)}{arrow(402,122,344,122)}{label(42,106,'18 kN',red)}{label(375,106,'18 kN',red)}
    {label(204,29,'Ties share 40% of thrust',inside)}{label(207,128,'Δp = 1.4 MPa')}{label(208,225,'Mean R 150 mm · wall 3 mm · NTS',gray)}
  </>),
  8:drawing("Two tensile stress ranges",
    "The first cycle ranges from zero to 200 MPa. The second ranges from 100 to the same 200 MPa. Each vertical segment denotes a range, with no assumption about timing.", 213, <>
    {path('M99 35H362 M99 100H362 M99 165H362',1,gray,'none','5 5')}
    {path('M174 35V165 M307 35V100',3,inside)}{node(174,35)}{node(174,165)}{node(307,35)}{node(307,100)}
    {label(53,41,'200 MPa')}{label(53,106,'100 MPa')}{label(52,171,'0')}{label(175,197,'First')}{label(307,197,'Second')}
  </>),
  9:drawing("Variation of axial rigidity",
    "Axial rigidity increases exponentially from 24 MN to 72 MN over the 1.2 m member. The vertical coordinate is EA. No displacement or strain profile is plotted.", 207, <>
    {arrow(102,161,102,10,gray,true,1.3)}{arrow(102,161,380,161,gray,true,1.3)}
    {path(curve(t=>[102+233*t,161-41*3**t]),2.4,inside)}{path('M102 38H335V161',1,gray,'none','5 4')}
    {node(102,120)}{node(335,38)}{label(58,42,'72 MN')}{label(58,126,'24 MN')}{label(102,186,'0')}{label(335,186,'1.2 m')}{label(397,167,'x',gray)}{label(138,26,'EA',inside)}
  </>),
  11:drawing("Two ties between parallel plates",
    "A and B are parallel ties connected to the same two rigid plates. Both start stress-free. The plate spacing may change during heating but the plates remain parallel. No external axial force is applied.", 183, <>
    {rect(64,43,15,119,wash)}{rect(341,43,15,119,wash)}{steel(79,72,341,12)}{steel(79,131,341,12)}
    {label(207,56,'A')}{label(207,116,'B')}{label(210,24,'Rigid plates',gray)}
  </>),
  12:drawing("Joined spans at a load",
    "The left segment has rigidity EI and the right has 3EI. A downward force acts at their perfectly bonded junction. The segment lengths are illustrative.", 165, <>
    {rect(27,86,194,24,wash)}{rect(221,86,172,24,paper)}{path('M221 86V110',2.6,inside)}{arrow(221,15,221,84)}{label(245,35,'P',red)}
    {label(114,104,'EI')}{label(315,104,'3EI')}{label(221,139,'Joined',inside)}
  </>),
  13:drawing("Internal torque by station",
    "The trace is +120 N·m over the first 0.40 m and −80 N·m over the next 0.60 m. The jump separates the two spans. No energy density is shown.", 237, <>
    {arrow(105,166,105,13,gray,true,1.35)}{arrow(105,109,386,109,gray,true,1.35)}{path('M105 37H205 M205 157H355',2.5,inside)}{path('M205 37V170 M355 109V170',1,gray,'none','5 5')}
    {label(55,42,'+120 N·m',inside)}{label(55,162,'−80 N·m',inside)}{label(82,115,'0')}{label(400,115,'x',gray)}{span(105,205,205,174,'0.40 m')}{span(205,355,205,174,'0.60 m')}
  </>),
  14:drawing("Cantilever loaded on the outer half",
    "The clamp is at x = 0. A uniform downward 0.30 kN/m load begins halfway along the 2 m beam and extends to the free tip. Only the outer 1 m is loaded.", 196, <>
    {fixed(101,48)}{rect(48,99,320,14,wash)}{path('M208 47H368',1.75,red)}
    {[208,240,272,304,336,368].map(x=><g key={x}>{arrow(x,47,x,98)}</g>)}
    {label(288,30,'0.30 kN/m',red)}{span(208,368,149,115,'1 m')}{span(48,368,182,151,'2 m')}{label(76,140,'0')}{label(399,110,'x',gray)}
  </>),
  16:drawing("A positive-diagonal rosette",
    "The grids at 0°, +45° and 90° have corrected readings of 500, 600 and −100 microstrain respectively. The grid symbols are separated radially for clarity.", 231, <>
    {axis(106,159,362,159)}{axis(149,28,149,199)}{path('M149 159L239 69',1,gray,'none','5 4')}{gauge(149,159,0)}{gauge(149,159,45)}{gauge(149,159,90)}
    {label(96,57,'90° −100 με')}{label(280,57,'+45° 600 με')}{label(299,139,'0° 500 με')}{label(377,165,'x',gray)}{label(168,36,'y',gray)}
  </>),
  17:drawing("Core and both skins",
    "A 50 mm wide section has a central 20 mm core with two 2 mm skins, one on each face. The core modulus is 4 GPa. Both skins have modulus 80 GPa. The dashed centroidal axis is horizontal.", 235, <>
    {rect(73,57,250,10,wash,inside)}{rect(73,67,250,100,paper)}{rect(73,167,250,10,wash,inside)}{axis(52,117,345,117)}
    {span(73,323,37,54,'50 mm')}{height(368,67,167,326,'20 mm')}
    {label(196,97,'Core 4 GPa')}{label(191,219,'Skins 2 mm · 80 GPa',inside)}{path('M282 176L262 200 M74 62H33V192L86 212',1.1,inside)}
  </>),
  18:drawing("Pitch around an interior connector",
    "Three consecutive fasteners lie along a straight seam. Two dashed lines delimit the middle connector’s tributary interval. Its center is halfway between the lines. The shear-flow distribution is omitted.", 167, <>
    {rect(22,72,376,37,wash)}{[65,210,355].map(x=><g key={x}>{circle(x,90.5,10)}{circle(x,90.5,3,ink)}</g>)}
    {path('M137.5 19V126 M282.5 19V126',1.55,inside,'none','5 4')}{span(137.5,282.5,46,67,'Pitch')}{label(210,148,'Connector')}{path('M210 108V125',1,gray)}
  </>),
  19:drawing("Opening of an edge crack",
    "Remote tension acts normal to the line of a single crack entering the plate from one edge. Its depth is 2.5 mm. The residual contribution is specified as a stress intensity. Plate dimensions are schematic.", 236, <>
    {rect(93,61,216,111,wash)}{path('M92 114H154',2.5,inside)}{[135,201,267].map(x=><g key={x}>{arrow(x,60,x,13)}{arrow(x,173,x,219)}</g>)}
    {label(351,35,'140 MPa',red)}{span(93,154,99,113,'2.5 mm')}
    {label(247,117,'Residual')}{label(247,142,'+4 MPa√m',inside)}
  </>),
  20:drawing("Gauge at the initial bow",
    "The unloaded column is bowed in its first mode. A dashed chord connects the two pin centers. A gauge is zeroed at midheight on the initial shape. The drawn offset is exaggerated.", 261, <>
    {axis(166,20,166,235)}{path(curve(t=>[166+34*Math.sin(t*Math.PI),26+204*t]),5)}{node(166,26)}{node(166,230)}
    {path('M203 128H254',2)}{rect(254,112,74,32,wash,ink,3)}{label(291,134,'Zero',inside)}{label(291,93,'Gauge')}
    {label(86,87,'Chord',gray)}{path('M111 91L166 109',1,gray)}{label(66,228,'Bow NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
