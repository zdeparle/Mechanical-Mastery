import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,span,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Spring nodes with imposed end motion",
    "A spring of 120 N/mm joins nodes 1 and 2. A second spring of 180 N/mm joins 2 and 3. Node 1 is fixed, node 2 is loaded 30 N left and node 3 moves 0.50 mm right.",166,<>
    {hatch(26,75,12,62)}{rect(382,75,10,62)}
    {axis(14,105,404,105)}
    {coil(38,105,210,8)}{coil(210,105,382,8)}
    {[38,210,382].map((x,i)=><g key={x}>{circle(x,105,5)}{label(x,68,String(i+1))}</g>)}
    {path('M210 45V94M382 45V57',1,gray,'none','3 4')}
    {arrow(210,42,127,42)}{label(168,27,'30 N',red)}
    {arrow(308,42,382,42,motion,true)}{label(340,27,'0.50 mm',motion)}
    {label(37,47,'u₁ = 0',gray)}{label(123,150,'120 N/mm')}{label(297,150,'180 N/mm')}
  </>),
  3:drawing("Tapered axial element",
    "A two-node bar runs from x = 0 to 300 mm. Cross-sectional area rises linearly from 50 to 100 mm². The outline represents area, with E uniform at 210 GPa.",178,<>
    {path('M54 65L366 42V134L54 111Z',1.7,ink,wash)}
    {axis(19,88,401,88)}
    {circle(54,88,5)}{circle(366,88,5)}
    {label(54,51,'50 mm²',inside)}{label(366,28,'100 mm²',inside)}
    {label(210,79,'E = 210 GPa')}
    {span(54,366,153,138,'300 mm')}
    {label(210,29,'Width represents A(x)',gray,'middle',14)}
  </>),
  4:drawing("Distributed axial load changing sign",
    "The graph is the signed axial load per unit length, ranging linearly from −300 N/m at the left node to +900 N/m at the right. Positive load acts along +x over a 0.60 m element.",237,<>
    {arrow(70,151,70,11,ink,true,1.5)}{arrow(70,110,399,110,ink,true,1.5)}
    {label(80,23,'q in N/m',ink,'start',15)}{label(402,130,'x')}
    {path('M70 29H364V110M70 137H364',1,gray,'none','4 4')}
    {path('M70 137L364 29',2.2,red)}
    {label(59,35,'+900',red,'end',15)}{label(59,142,'−300',red,'end',15)}
    {path('M70 152V170M364 110V170',1,gray,'none','4 4')}
    {rect(70,171,294,16)}{circle(70,179,4)}{circle(364,179,4)}
    {arrow(267,151,345,151,ink,true,1.4)}{label(251,156,'+x')}
    {span(70,364,223,192,'0.60 m')}
  </>),
  6:drawing("Cantilever end coordinates",
    "The left end of a 1.20 m span is clamped. At the right end the prescribed transverse displacement is +6.0 mm and the slope is +0.0040 rad. The midspan section is marked on the undeformed axis.",188,<>
    {hatch(20,49,14,88)}
    {rect(34,98,310,14)}
    {circle(344,105,4)}
    {path('M189 74V136',1,gray,'none','5 3')}{label(189,65,'L/2')}
    {arrow(344,97,344,27,motion,true)}{label(331,38,'+6.0 mm',motion,'end')}
    {path('M373 127A37 37 0 0 0 367 76',2,motion,'none','6 4')}
    {arrow(373,82,365,75,motion,true)}
    {label(391,153,'+0.0040 rad',motion,'end',15)}
    {span(34,344,175,160,'1.20 m')}{path('M34 142V160M344 112V133',1,gray)}
  </>),
  7:drawing("Traction on a straight plate edge",
    "A plate 6 mm thick has a loaded edge 120 mm long. Arrows in the positive x direction increase linearly from 2 MPa at one endpoint to 5 MPa at the other.",213,<>
    {path('M91 26H212V186H91L78 171L104 145L78 119L104 93L78 67L104 41Z',1.6,ink,wash)}
    {path('M66 26H42M65 186H42M48 26V186M45 34L48 26L51 34 M45 178L48 186L51 178',1,gray)}
    <g transform="translate(31 106) rotate(-90)">{label(0,0,'120 mm')}</g>
    {[0,1,2,3,4,5,6,7,8].map(i=><g key={i}>{arrow(212,26+i*20,322-i*7.5,26+i*20,red,false,1.65)}</g>)}
    {path('M322 26L262 186',1.4,red)}
    {label(332,32,'5 MPa',red,'start')}{label(274,192,'2 MPa',red,'start')}
    {label(152,101,'6 mm')}{label(152,122,'thick',gray,'middle',14)}
    {arrow(334,105,397,105,ink,true,1.5)}{label(365,93,'+x',ink)}
  </>),
  9:drawing("Uniform axial line load",
    "A fixed left end and free right end bound one linear element of length 1.0 m. A constant axial load of 800 N/m acts rightward. The section at one quarter of the length is marked.",178,<>
    {hatch(22,50,13,79)}{rect(35,83,332,26)}
    {[0,1,2,3,4,5].map(i=><g key={i}>{arrow(47+54*i,61,88+54*i,61)}</g>)}
    {label(203,31,'800 N/m',red)}
    {circle(35,96,4)}{circle(367,96,4)}
    {path('M118 73V128',1.5,inside,'none','5 3')}{label(118,144,'L/4',inside)}
    {label(261,101,'EA = 2.0 MN')}
    {span(35,367,165,132,'1.0 m')}
  </>),
  11:drawing("Inclined truss and nodal motions",
    "Node 1 is at the origin and node 2 is at (600, 800) mm. Their displacement pairs are (+0.10, −0.05) and (+0.24, −0.08) mm. Coordinates and displacements use the same rightward x and upward y directions.",224,<>
    {arrow(69,181,393,181,ink,true,1.4)}{arrow(69,181,69,10,ink,true,1.4)}
    {label(399,202,'x')}{label(53,22,'y')}
    {path('M69 181L177 37',10,ink)}{path('M69 181L177 37',7,wash)}
    {circle(69,181,6)}{circle(177,37,6)}
    {path('M69 37H166 M177 46V181',1,gray,'none','4 4')}
    {label(52,201,'(0, 0)')}{label(194,34,'(600, 800)',ink,'start')}
    {label(193,63,'u₂ = (+0.24, −0.08)',motion,'start',15)}
    {label(113,164,'u₁ = (+0.10, −0.05)',motion,'start',15)}
    {label(390,107,'All in mm',gray,'end')}
  </>),
  12:drawing("Uniform load between clamps",
    "A 2 m member is clamped at both ends under 900 N/m downward. Positive transverse motion is upward. Positive rotation follows an increasing upward slope.",173,<>
    {hatch(28,78,12,62)}{hatch(380,78,12,62)}{rect(40,100,340,14)}
    {path('M40 48H380',1.7,red)}
    {Array.from({length:11},(_,i)=><g key={i}>{arrow(40+34*i,48,40+34*i,96,red,false,1.6)}</g>)}
    {label(210,29,'900 N/m',red)}
    {span(40,380,160,143,'2 m')}
  </>),
} satisfies Record<number,Drawing>
