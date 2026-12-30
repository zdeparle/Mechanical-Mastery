import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const thermal=(a:number,b:number,y:number,s:string,color=ink)=><g>{path('M'+a+' '+y+'H'+b,1.6)}{rect((a+b)/2-23,y-6,46,12,paper,color)}{label((a+b)/2,y-15,s,color)}</g>
const node=(x:number,y:number)=><g>{circle(x,y,4,ink)}</g>
const exchanger=()=><g>{rect(107,40,206,135,paper,ink,9)}{path('M107 107.5H313',1.5)}{arrow(18,77,399,77,red)}{arrow(399,139,18,139,green,true)}</g>

export default {
  1:drawing("Flow in a uniformly heated tube",
    "A longitudinal cut shows a stream moving right through a round tube. Equal arrows mark uniform heating into the fluid at the upper and lower walls. Neither downstream temperature profile is specified.", 183, <>
    {rect(35,46,350,10,wash)}{rect(35,128,350,10,wash)}
    {[64,143,222,301,380].map(x=><g key={x}>{arrow(x,13,x,56)}{arrow(x,171,x,128)}</g>)}
    {arrow(45,91,148,91,green,true)}{label(186,97,'Flow',green)}{label(302,87,'Uniform input',red)}{label(302,110,'Wall to fluid',red)}
  </>),
  3:drawing("Linear source along a strip",
    "Volumetric heat production rises linearly with x as specified. The origin is at the left end of the strip, its length is 0.20 m and its section area is constant at 40 mm². The 36 W loss includes all surfaces.", 217, <>
    {path('M77 21V126H356',1.4)}
    {path('M77 78L343 30',2.4,red)}{path('M343 30V126',1,gray,'none','4 4')}
    {label(52,84,'4.0',red)}{label(163,37,'MW/m³',red)}
    {rect(77,135,266,21,wash)}{label(210,152,'40 mm² section')}
    {label(77,179,'0')}{label(343,179,'0.20 m')}{label(210,206,'Loss from all faces 36 W',gray)}
  </>),
  4:drawing("Surface identities and the known view",
    "The interface diagram uses three numbered nodes. Flat areas 1 and 2 are 0.30 and 0.50 m². Only the given view from 1 to the rest of the enclosure, 3, is marked. Positions are schematic.", 193, <>
    {circle(75,51,21,wash)}{circle(75,129,21,wash)}{circle(318,51,21,paper)}
    {label(75,57,'1')}{label(75,135,'2')}{label(318,57,'3')}
    {arrow(97,51,296,51,inside,true)}{label(201,35,'0.40',inside)}
    {label(75,95,'0.30 m²')}{label(75,174,'0.50 m²')}
    {label(318,95,'Enclosure')}{label(279,165,'View direction only',gray)}
  </>),
  6:drawing("A common interface before the split",
    "Heat passes through a 0.25 K/W element before splitting. The upper path includes 0.40 and 1.60 K/W. The lower path has 3.0 K/W. Both join at the cold node.", 215, <>
    {path('M139 48V162 M357 48V162 M357 105H389')}
    {thermal(38,139,105,'0.25')}{thermal(139,245,48,'0.40',inside)}{thermal(245,357,48,'1.60')}{thermal(139,357,162,'3.0')}
    {node(38,105)}{node(139,105)}{node(357,105)}{node(389,105)}
    {arrow(38,41,38,98)}{label(40,30,'24 W',red)}
    {label(379,132,'Cold')}{label(209,201,'Resistances in K/W',gray)}
  </>),
  7:drawing("Four ports of a counterflow unit",
    "Hot fluid enters on the left at 150 °C and exits at 90 °C. Cold fluid enters on the right at 30 °C and exits on the left at 110 °C. The arrows denote flow and have no temperature scale.", 198, <>
    {exchanger()}
    {label(58,61,'150 °C',red)}{label(363,61,'90 °C',red)}
    {label(58,165,'110 °C',green)}{label(363,165,'30 °C',green)}
    {label(210,28,'Hot side 1.60 kW/K')}
  </>),
  8:drawing("Neighboring control volumes",
    "Two cell centers lie on opposite sides of a common face of area A. The distances d₁ and d₂ end at that face. The two materials have different conductivities. Relative widths are illustrative.", 187, <>
    {rect(32,45,138,82,paper)}{rect(170,45,218,82,wash)}
    {path('M170 38V132',2.5,inside)}{label(170,26,'Face A',inside)}
    {node(101,86)}{node(279,86)}{label(101,72,'k₁')}{label(279,72,'k₂')}
    {span(101,170,169,95,'d₁')}{span(170,279,169,95,'d₂')}
  </>),
  11:drawing("Fin footprints and exposed faces",
    "The front view shows ten attachment strips. The side detail shows one projected fin and its original attachment. The footprint and the added exposed area are stated per fin. This diagram is schematic.", 222, <>
    {rect(26,46,143,138,paper)}
    {Array.from({length:10},(_,i)=><g key={i}>{rect(36+13.4*i,57,2.04145,116,wash,inside)}</g>)}
    {label(97,29,'Ten footprints',inside)}{label(98,207,'0.00030 m² each',inside)}
    {rect(239,52,18,117,wash)}{rect(257,94,117,25,paper)}
    {path('M257 94V119',3,inside)}{path('M257 94H374V119H257',2.8,green)}
    {label(320,29,'Exposed',green)}{label(324,70,'0.0060 m²',green)}
    {label(305,201,'Detail · NTS',gray)}
  </>),
  12:drawing("Two zones of a traverse",
    "For the circular example shown an inner core and an outer annulus each occupy half the flow area. The hot core speed is twice the mean speed assigned to the outer region. Both flows are axial.", 221, <>
    {circle(139,110,92,wash,green,1.8)}{circle(139,110,65.0538,paper,red,1.8)}
    {label(139,103,'Core',red)}{label(139,128,'2v',red)}
    {path('M214 87L249 65H266',1,green)}{label(274,70,'Outer · v',green,'start')}
    {label(319,126,'Each region')}{label(319,149,'has half')}{label(319,172,'the area')}
  </>),
  14:drawing("Radiation measured at one face",
    "A panel at 340 K has a total outward radiative rate per area of 900 W/m². The incident irradiation is unknown. The slanted arrows show direction of exchange only.", 182, <>
    {rect(47,113,326,31,wash)}
    {arrow(88,36,154,112,inside,true)}{arrow(242,112,317,31,red)}
    {label(91,24,'Irradiation ?',inside)}{label(348,77,'900 W/m²',red)}
    {label(210,134,'340 K')}{label(210,170,'Directions only',gray)}
  </>),
  17:drawing("Two full-width strips in one stream",
    "A single plate begins at x = 0. A spans 1 to 4 cm and B spans 4 to 9 cm. The unmarked first centimeter belongs to neither strip. The arrows show flow direction only.", 176, <>
    {rect(77,41,297,83,paper)}{rect(110,41,99,83,wash)}{path('M209 41V124',1.5,inside)}
    {label(159,90,'A')}{label(292,90,'B')}
    {[56,84,111].map(y=><g key={y}>{arrow(17,y,64,y,green,true)}</g>)}
    {label(77,149,'0')}{label(110,149,'1')}{label(209,149,'4')}{label(374,149,'9')}{label(294,149,'x (cm)',gray)}
  </>),
  19:drawing("Counterflow inlet data",
    "The hot stream enters from the left at 115 °C. The cold stream enters from the right at 25 °C. Each stream has a capacity rate of 2.0 kW/K. Neither outlet value is supplied.", 214, <>
    {exchanger()}{label(59,59,'115 °C',red)}{label(359,59,'Out',red)}
    {label(59,166,'Out ?',green)}{label(359,166,'25 °C',green)}
    {label(209,28,'2.0 kW/K each')}{label(210,201,'UA = 3.0 kW/K')}
  </>),
  20:drawing("Thermal path from the junction",
    "All 40 W reach the case through 0.50 K/W. The junction is limited to 350 K. Air and external surfaces are both at 300 K. The case loses heat by convection and radiation. Arrow lengths carry no power scale.", 203, <>
    {thermal(73,215,99,'0.50 K/W')}{node(73,99)}{node(215,99)}
    {arrow(17,99,66,99)}{label(42,79,'40 W',red)}{label(72,127,'Junction')}{label(72,150,'350 K limit',inside)}
    {label(215,126,'Case')}{arrow(222,94,303,46,green,true)}{arrow(222,104,303,152,green,true)}
    {label(352,38,'Air',green)}{label(352,62,'300 K')}
    {label(352,145,'Surfaces',green)}{label(352,170,'300 K')}
  </>),
} satisfies Record<number,Drawing>
