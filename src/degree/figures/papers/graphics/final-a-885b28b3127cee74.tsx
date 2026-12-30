import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>

export default {
  1:drawing("Measured offsets at two holes",
    "Each local cross marks a basic axis. The measured center of A lies 0.030 mm right and 0.040 mm up. The measured center of B lies 0.060 mm left and 0.045 mm up. The two separate views share a scale.", 232, <>
    {[83,350].map(x=><g key={x}>{axis(Math.max(x-126,12),145,Math.min(x+89,402),145)}{axis(x,38,x,175)}{circle(x,145,5)}</g>)}
    {path('M83 73H137V145 M350 64H242V145',1.1,gray,'none','4 4')}
    {circle(137,73,5,red,red)}{circle(242,64,5,red,red)}
    {label(105,24,'A   Ø8.024 mm')}{label(310,24,'B   Ø8.048 mm')}
    {label(105,198,'(+0.030, +0.040)',red)}{label(310,198,'(−0.060, +0.045)',red)}
    {label(210,219,'Offsets in mm',gray)}
  </>),
  3:drawing("Flange, boss and bore",
    "An axial section shows the 60 mm flange 8 mm thick and a centered 32 mm boss rising 12 mm above it. A straight 20 mm bore crosses both steps. The two portions share one flat interface.", 246, <>
    {path('M60 133H130V73H160V173H60Z M360 133H290V73H260V173H360Z',1.9,ink,wash)}
    {axis(210,46,210,205)}
    {span(130,290,34,71,'Ø32 mm')}{span(160,260,204,173,'Ø20 mm')}{span(60,360,235,178,'Ø60 mm')}
    {height(82,73,133,130,'12 mm')}{height(386,133,173,360,'8 mm')}
  </>),
  4:drawing("Round pin inside a slot",
    "The slot has two semicircular ends. The nominal 48 mm spans the outermost ends. One pin lies on the centerline at an arbitrary intermediate position. The fit is exaggerated.", 202, <>
    {rect(16,57,388,111,wash)}
    {path('M72 75H348A37 37 0 0 1 348 149H72A37 37 0 0 1 72 75Z',1.75,ink,paper)}
    {axis(22,112,395,112)}
    {circle(162,112,31,wash,inside,2)}
    {axis(162,69,162,154)}{span(35,385,37,112,'48.00 ± 0.15 mm')}
    {height(291,75,149,264,'≥10.40 mm')}
    {label(211,188,'Ø9.90 to 10.05 mm · NTS',inside)}
  </>),
  5:drawing("Tray at the stop",
    "The seated tray has one clamp shoe pressing vertically. The upper and lower contacts are frictionless. No side contact is shown. The side view is schematic.", 184, <>
    {hatch(41,122,338,23)}{rect(78,90,264,32,wash)}{rect(180,73,60,17,paper)}
    {path('M200 73V44H220V73',1.5)}
    {arrow(210,11,210,69)}{label(270,38,'Clamp',red)}
    {label(113,112,'Tray')}{label(210,169,'Seat')}
  </>),
  7:drawing("The same pin in two views",
    "The top view joins (10, 8) to (25, 28) in x and y. The front joins (10, 6) to (25, 26) in x and z. Both projections share scale and x stations. All lengths are in mm.", 289, <>
    {path('M152 27V260 M227 27V260',1,gray,'none','4 4')}
    {path('M152 127L227 27 M152 260L227 160',2.5)}
    {[ [152,127],[227,27],[152,260],[227,160] ].map(([x,y],i)=><g key={i}>{circle(x,y,4,red,red)}{label(x+(i%2?15:-15),y+5,['A (10, 8)','B (25, 28)','A (10, 6)','B (25, 26)'][i],ink,i%2?'start':'end')}</g>)}
    {label(86,80,'Top  xy')}{label(74,212,'Front  xz')}
    {label(377,280,'mm',gray)}
  </>),
  9:drawing("Opposed recesses",
    "An upper flat-bottomed recess is cut 9.0 mm nominally into a 24.0 mm thick plate. A second flat recess is cut upward from underneath to nominal depth d. The required minimum web is 2.50 mm. Shape and proportions are illustrative.", 279, <>
    {path('M102 40H148V112H272V40H313V232H255V156H165V232H102Z',2,ink,wash)}
    {axis(210,20,210,248)}
    {height(53,40,232,102,'24.0 ± 0.1')}
    {height(363,40,112,272,'9.0 ± 0.2')}
    {height(363,156,232,255,'d ±0.15')}
    {label(210,139,'Web ≥2.50 mm',inside)}
    {label(210,268,'mm · schematic',gray)}
  </>),
  11:drawing("Free seal and installed seal",
    "The left sketch shows the free seal. In the right sketch a spacer of thickness S shares a cavity of height H with the compressed seal. The two seal contact faces are separated by G. Dimensions are schematic.", 237, <>
    {rect(28,93,123,77,paper,inside,6)}
    {label(89,77,'Free seal',inside)}{label(90,138,'Seal*',inside)}
    {hatch(205,26,164,16)}{hatch(205,170,164,16)}
    {rect(233,42,98,55,paper,inside,5)}{rect(233,97,98,73,wash)}
    {label(282,75,'Seal',inside)}{label(282,139,'Spacer')}
    {height(390,42,170,372,'H')}{height(201,42,97,232,'G')}{height(201,97,170,232,'S')}
    {label(210,218,'* 3.00 to 3.08 mm · NTS',gray)}
  </>),
  13:drawing("Two reports from the right face",
    "Both units touch the same left reference. The right edges supply separate distances to a feature. Nominal sketches have identical feature positions so the signed change cannot be read from the drawing. All labels are in mm.", 265, <>
    {hatch(35,19,14,196)}
    {[0,1].map(i=><g key={i} transform={`translate(0 `+i*115+')'}>{rect(49,46,336,31,wash)}{axis(151,34,151,87)}{circle(151,61.5,9)}{span(49,385,30,46,i===0?'100.08':'99.94')}{span(151,385,104,77,i===0?'69.96':'69.90')}{label(91,67,i===0?'1':'2')}</g>)}
    {label(210,251,'mm · positions NTS',gray)}
  </>),
  14:drawing("Circle locations on the sketch",
    "Two equal circles of radius 5 mm have centers 40 mm apart on the fixed line y = 12 mm. Center 2 lies to the right of center 1. Neither center has a marked x position.", 201, <>
    {circle(89,85,30,wash)}{circle(329,85,30,wash)}
    {axis(18,85,402,85)}{axis(89,47,89,124)}{axis(329,47,329,124)}
    {span(89,329,33,50,'40 mm')}{label(209,74,'y = 12 mm')}
    {label(89,142,'1')}{label(329,142,'2')}
    {path('M111 106L167 159H209',1,gray)}
    {label(253,164,'R5 mm')}
  </>),
  16:drawing("Tool pad at the start",
    "In plan the pad of radius 4 mm starts at (45, 0) mm. Its center follows a quarter-circle toward positive y. A fixed post of radius 3 mm has center (30, 40) mm. The center path is dashed.", 282, <>
    {path('M66 18V218H367',1.45,gray)}{label(50,25,'y')}{label(382,224,'x')}
    {path('M246 218A180 180 0 0 0 66 38',1.7,motion,'none','7 6')}
    {circle(246,218,16,wash,inside,2)}{circle(246,218,2,ink)}
    {circle(186,58,12,wash,ink,2)}{circle(186,58,2,ink)}
    {path('M198 55L222 42H245 M262 213L284 187H302',1.1,gray)}
    {label(257,46,'Post R3',ink,'start')}{label(260,70,'(30, 40)',ink,'start')}
    {label(309,192,'Pad R4',inside,'start')}
    {span(66,246,263,236,'45 mm')}{label(50,224,'O')}{label(369,268,'mm',gray)}
  </>),
  17:drawing("Parallel axes in end view",
    "The bore diameter is 15.036 mm and the pin diameter is 14.980 mm. A separate enlarged view locates one axis 0.015 mm to the right and 0.020 mm above the other. Only separation magnitudes are specified.", 215, <>
    {circle(79,60,36,wash)}{circle(79,60,21)}{axis(31,60,127,60)}{axis(79,16,79,106)}
    {circle(79,150,21,wash)}{axis(44,150,114,150)}{axis(79,123,79,180)}
    {label(80,118,'Ø15.036 mm')}{label(80,200,'Ø14.980 mm')}
    {path('M204 145H288V33',1.1,gray,'none','5 4')}
    {circle(204,145,5,ink)}{circle(288,33,5,red,red)}
    {span(204,288,173,151,'0.015 mm')}{height(356,33,145,297,'0.020 mm')}
    {label(286,201,'Offsets enlarged',gray)}
  </>),
  19:drawing("Two gap readings",
    "The inclusive specification extends from 0.180 to 0.240 mm. The first reported gap is 0.194 mm and the second is 0.231 mm. The two readings share one linear scale.", 163, <>
    {path('M45 41V98 M375 41V98 M45 72H375',1.8)}
    {label(45,121,'0.180')}{label(375,121,'0.240')}
    {[122,325.5].map((x,i)=><g key={x}>{path('M'+x+' 39V70',1.4,red)}{circle(x,72,4,red,red)}{label(x,27,i?'0.231':'0.194',red)}</g>)}
    {label(210,145,'Gap in mm',gray)}
  </>),
  20:drawing("Gauge head at its seat",
    "The gauge arm projects horizontally from its seat on the left. A downward service load P acts 90 mm from that seat. The arm is shown in its reference position. No shift or seat reactions are drawn.", 196, <>
    {hatch(45,42,27,113)}
    {path('M72 74H298L318 83H360V110H110L72 133Z',1.75,ink,wash)}
    {path('M334 110V133L342 144L350 133V110',1.7,ink,paper)}
    {axis(342,76,342,148)}
    {arrow(342,22,342,82)}{label(365,39,'P',red)}
    {label(56,27,'Seat')}{span(72,342,181,151,'90 mm')}
  </>),
} satisfies Record<number,Drawing>
