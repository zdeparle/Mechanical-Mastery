import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const thermal=(a:number,b:number,y:number,s:string,color=ink)=><g>{path('M'+a+' '+y+'H'+b,1.6)}{rect((a+b)/2-23,y-6,46,12,paper,color)}{label((a+b)/2,y-15,s,color)}</g>
const node=(x:number,y:number)=><g>{circle(x,y,4,ink)}</g>
const generated=(x:number,y:number,w:number,h:number,n:number,m:number)=><g>{Array.from({length:n*m},(_,i)=><g key={i}>{circle(x+w*(.5+i%n)/n,y+h*(.5+Math.floor(i/n))/m,2,red,red)}</g>)}</g>

export default {
  1:drawing("One active coupon face",
    "The top surface is at 360 K, facing air at 300 K and large black surroundings at 290 K. Insulation covers all other sides. The 0.060 m² area is the exposed face.", 205, <>
    {path('M29 69V18H391V69',3)}
    {label(212,43,'Surroundings 290 K')}
    {label(104,80,'Air at 300 K',green)}
    {rect(67,116,286,32,wash)}{path('M67 116H353',3,red)}
    {hatch(54,116,13,32)}{hatch(353,116,13,32)}{hatch(54,148,312,12)}
    {label(308,104,'360 K',red)}{label(164,105,'0.060 m²')}
    {label(211,188,'Insulated back and edges',gray)}
  </>),
  2:drawing("Guarded two-layer specimen",
    "Two layers of thickness 4 and 3 mm share a single contact. Heat of 48 W passes left to right. The measured difference of 42 K spans both outer solid faces.", 239, <>
    {rect(104,74,120,96,paper)}{rect(224,74,90,96,wash)}
    {path('M224 74V170',2.5,inside)}
    {span(104,224,50,70,'4 mm')}{span(224,314,50,70,'3 mm')}
    {arrow(17,123,104,123)}{label(58,110,'48 W',red)}
    {label(164,129,'0.80')}{label(269,129,'0.30')}
    {span(104,314,207,177,'42 K drop')}{label(212,231,'Conductivities in W/(m·K)',gray)}
  </>),
  3:drawing("Heat generation with unequal boundaries",
    "The dotted region represents positive uniform volumetric heating. The left boundary is insulated. The right face is held at a prescribed temperature.", 181, <>
    {rect(144,26,135,123,paper)}{generated(144,26,135,123,5,5)}{hatch(130,26,14,123)}
    {path('M279 26V149',3,inside)}
    {label(68,84,'Insulated')}{label(345,75,'Prescribed',inside)}{label(345,98,'temperature',inside)}
    {label(211,172,'Generation',red)}
  </>),
  4:drawing("Straight fin with an insulated tip",
    "The side view shows a 50 mm long fin with an insulated end. The enlarged rectangular section has area 20 mm² and exposed perimeter 24 mm. Views use different scales.", 205, <>
    {hatch(25,66,14,68)}{rect(39,96.28,186,7.44,wash)}{hatch(225,96.28,8,7.44,4)}{span(39,225,46,87,'50 mm')}
    {label(47,161,'Base')}{label(193,161,'Insulated')}
    {path('M230 111L215 137',1,gray)}
    {rect(266,83,129,25.8,paper,inside)}
    {label(331,63,'Section',inside)}{label(331,135,'20 mm²')}{label(331,160,'P = 24 mm')}
    {label(209,193,'Separate scales',gray)}
  </>),
  6:drawing("Half cell at the surface",
    "The dashed divider lies halfway from surface node s to the next node 1. Uniform grid spacing is 2.0 mm. The convecting fluid lies to the left and the grid continues right.", 205, <>
    {rect(164,53,230,95,paper)}
    {path('M165 54H214V147H165Z',.4,wash,wash)}
    {path('M214 53V148M314 53V148',1.2,gray,'none','5 4')}
    {axis(151,100,399,100)}{[164,264,364].map((x,i)=><g key={x}>{node(x,100)}{label(x,87,['s','1','2'][i])}</g>)}
    {label(80,72,'Fluid',green)}{label(81,97,'1800 W/(m²·K)',green)}
    {label(191,32,'Half cell')}{path('M190 38V60',1.2,gray)}
    {span(164,264,187,152,'2.0 mm')}
  </>),
  7:drawing("Normal coordinate at a warm wall",
    "The wall is at 70 °C and the free stream at 25 °C. The coordinate y starts at the surface, positive into the fluid. The arrow across the figure represents the free stream.", 182, <>
    {hatch(27,132,366,16)}
    {arrow(94,132,94,26,ink,true)}{label(70,33,'y')}
    {arrow(161,44,368,44,green,true)}{label(265,29,'25 °C',green)}
    {label(253,100,'Fluid')}{label(201,122,'70 °C',red)}
    {label(94,170,'y = 0')}
  </>),
  8:drawing("Two solid conductors",
    "Materials A and B meet at the vertical interface. The x coordinate increases from A to B. No temperature or flux values are drawn.", 157, <>
    {rect(50,47,156,66,paper)}{rect(206,47,164,66,wash)}{path('M206 47V113',2,inside)}
    {label(128,86,'kA')}{label(288,86,'kB')}{label(206,30,'Interface',inside)}
    {arrow(138,136,273,136,ink,true)}{label(289,142,'x')}
  </>),
  9:drawing("One generating node",
    "Generation adds 15 W to the node. Its neighbors at 60 and 30 °C connect through 2 and 3 W/K respectively. The third path leads to air at 20 °C through 1 W/K. Path directions are not assigned.", 227, <>
    {thermal(45,208,93,'2 W/K')}{thermal(208,373,93,'3 W/K')}
    {path('M208 93V188H371',1.6)}{thermal(208,371,188,'1 W/K',green)}
    {node(45,93)}{node(208,93)}{node(373,93)}{node(371,188)}
    {arrow(208,17,208,86)}{label(237,37,'15 W',red,'start')}
    {label(45,121,'60 °C')}{label(373,121,'30 °C')}{label(342,214,'Air 20 °C',green)}
    {label(180,123,'T ?')}
  </>),
  10:drawing("Two parallel paths across a wall",
    "A and B share both isothermal faces. With equal depth into the page, A has one quarter of the area. The two paths have equal length. The conductivity of A is four times that of B.", 201, <>
    {rect(83,33,254,32,wash)}{rect(83,65,254,96,paper)}
    {path('M83 33V161M337 33V161',3,inside)}
    {label(211,55,'Path A · 4k')}{label(211,120,'Path B · k')}{label(211,185,'Isothermal end faces',inside)}
  </>),
  12:drawing("Local coefficient along a plate",
    "Flow crosses the left edge. The plate is 0.80 m in the flow direction and 0.30 m across. The shaded strip occupies the entire width at an arbitrary station x.", 213, <>
    {rect(80,50,240,90,paper)}{rect(228,50,8,90,wash,inside)}
    {arrow(17,93,74,93,green,true)}{label(43,76,'Flow',green)}
    {label(82,34,'x = 0')}{label(232,33,'x',inside)}
    {path('M325 50H370V140H325',1,gray)}{label(371,101,'0.30 m')}
    {span(80,320,188,146,'0.80 m')}
  </>),
} satisfies Record<number,Drawing>
