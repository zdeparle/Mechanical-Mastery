import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, span, support, type Drawing} from '../../Ink'

const triad=(x:number,y:number)=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,-29.445,17,gray,true,1.3)}{arrow(0,0,29.445,17,gray,true,1.3)}{arrow(0,0,0,-34,gray,true,1.3)}{label(-40,26,'x',gray)}{label(40,26,'y',gray)}{label(0,-45,'z',gray)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const chart=(x:number,y:number,xLabel:string,yLabel:string)=><g>{arrow(x,y,393,y,gray,true,1.35)}{arrow(x,y,x,17,gray,true,1.35)}{label(x+13,25,yLabel,gray,'start')}{label(386,y+30,xLabel,gray,'end')}</g>
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const tick=(x:number,y:number,t:string)=><g>{path('M'+x+' '+y+'v6',1.15,gray)}{label(x,y+28,t)}</g>
const lineY=(x:number,y:number,n:string,w=354)=><g>{path('M'+x+' '+y+'H'+w,1,gray,'none','4 6')}{label(x-13,y+6,n,ink,'end')}</g>
const layers=(x:number,y:number,a:number,b:number,c:number)=><g>{rect(x,y,a,c,wash)}{rect(x+a,y,b,c,paper)}{path('M'+(x+a)+' '+y+'v'+c,2.15,inside)}</g>

export default {
  2:drawing("Through crack in a wide plate",
    "A central crack is drawn schematically across the loading direction. The indicated dimension spans both crack tips and is 2a = 5.0 ± 0.4 mm. Nominal tension is 160 ± 10 MPa. Width and crack position are illustrative.", 255, <>
    {rect(54,69,312,138,wash)}
    {[85,143,201,259,317].map(x=><g key={x}>{arrow(x,69,x,39)}{arrow(x,207,x,237)}</g>)}
    {path('M151 112H269',3,inside)}{span(151,269,167,117,'2a = 5.0 ± 0.4 mm')}
    {label(210,24,'160 ± 10 MPa',red)}
  </>),
  3:drawing("Two grip-travel readings",
    "At 0.90 kN the recorded travel is 0.090 mm. At 2.70 kN it is 0.210 mm. The chart does not fix the unknown travel zero or isolate the specimen contribution.", 218, <>
    {chart(87,160,'kN','mm')}{lineY(87,115,'0.090',161)}{lineY(87,55,'0.210',309)}
    {path('M161 115V160 M309 55V160',1.1,gray,'none','4 5')}
    {reading(161,115)}{reading(309,55)}{tick(161,160,'0.90')}{tick(309,160,'2.70')}
  </>),
  6:drawing("Cubic direction and plane",
    "An oblique view shows a patch of the (1, 2, 0) plane and a ray along [2, 1, −2] starting on that plane. The reference axes have equal three-dimensional scale. The displayed angles are projections.", 290, <>
    {path('M106.541 171L257.229 142V55L106.541 84Z',1.7,ink,wash)}
    {arrow(181.885,127.5,149.738,257.42,red,true)}{node(181.885,127.5)}
    {triad(340,104)}{label(159,47,'(1, 2, 0)')}{label(239,231,'[2, 1, −2]',red)}
  </>),
  9:drawing("Bonded layers under normal tension",
    "The 0.60 mm layer has modulus 6 GPa and the 1.40 mm layer has modulus 70 GPa. Outer faces are loaded normal to the interface. The full thickness increase is 0.0040 mm.", 205, <>
    {layers(83,69,75,175,66)}
    {span(83,158,38,65,'0.60 mm')}{span(158,333,38,65,'1.40 mm')}
    {label(120,109,'6 GPa')}{label(246,109,'70 GPa')}
    {[86,118].map(y=><g key={y}>{arrow(83,y,23,y)}{arrow(333,y,393,y)}</g>)}
    {label(210,174,'Total increase 0.0040 mm')}
  </>),
  13:drawing("Samples beside an interface",
    "One measurement is made within each layer beside their common interface. Dashed leaders label the two sample locations. The layer widths and the distances to the interface are illustrative.", 173, <>
    {layers(56,42,154,154,78)}
    {reading(197,81)}{reading(223,81)}
    {path('M196 73L135 37 M224 73L285 37',1.3,gray,'none','4 5')}
    {label(117,27,'1')}{label(303,27,'2')}{label(210,151,'Interface',inside)}
  </>),
  15:drawing("Two phases by volume",
    "Alpha occupies 60% of the volume and beta 40%. The phase densities are 3 and 9 g/cm³. The indicated B assays in these parts of the specimen are percentages by mass.", 183, <>
    {layers(35,47,210,140,99)}
    {label(139,75,'α · 60%')}{label(316,75,'β · 40%')}
    {label(139,103,'3 g/cm³')}{label(316,103,'9 g/cm³')}
    {label(139,131,'12% B')}{label(316,131,'51% B')}
    {label(210,28,'Widths by volume')}{label(210,171,'B by mass',gray)}
  </>),
  16:drawing("Two orientations in four-point bending",
    "Separate strips are loaded through two inner contacts and supported at two outer contacts. The enlarged scratch mark lies between the loads on the upper face in one orientation and on the lower face in the other. Fixture proportions are illustrative.", 267, <>
    {[0,1].map(i=><g key={i} transform={'translate(0 '+(i*126)+')'}>{rect(30,66,360,16,wash)}
    {support(52,82)}{support(368,82,true)}{arrow(129,23,129,66)}{arrow(291,23,291,66)}
    {path(i?'M205 82L210 76L215 82':'M205 66L210 72L215 66',2.3,inside)}
    {label(210,25,i?'Lower face':'Upper face')}{label(210,49,'scratch',inside)}</g>)}
  </>),
  17:drawing("Hardness rows for two steels",
    "Both steels are sampled at 10 and 25 mm from the cooled end. Dots mark the 56 and 35 HRC readings for A. Hollow diamonds mark the 48 and 42 HRC readings for B.", 255, <>
    {chart(63,187,'mm','HRC')}
    {[35,42,48,56].map(h=><g key={h}>{lineY(63,187-5*(h-27),String(h),318)}</g>)}
    {reading(163,42)}{reading(313,147)}{reading(163,82,false)}{reading(313,112,false)}
    {tick(163,187,'10')}{tick(313,187,'25')}
    {reading(114,235)}{label(169,241,'Steel A')}{reading(239,235,false)}{label(294,241,'Steel B')}
  </>),
  19:drawing("Relaxation observations",
    "Two records at 6 and 30 minutes have stresses of 28 and 7 MPa. The zero on the clock is the original time origin. There is no stress reading at that origin.", 209, <>
    {chart(59,157,'min','MPa')}
    {lineY(59,45,'28',111)}{lineY(59,129,'7',319)}{path('M111 45V157 M319 129V157',1.1,gray,'none','4 5')}
    {reading(111,45)}{reading(319,129)}{tick(59,157,'0')}{tick(111,157,'6')}{tick(319,157,'30')}
  </>),
  20:drawing("Two segments in series",
    "The first 200 mm segment has modulus 100 GPa and area 100 mm². Its 400 mm neighbor has modulus 70 GPa and an unknown area. A common 8 kN tensile load passes through both. Transverse dimensions are schematic.", 205, <>
    {layers(69,73,94,188,66)}
    {span(69,163,45,68,'200 mm')}{span(163,351,45,68,'400 mm')}
    {label(116,98,'100 GPa')}{label(116,122,'100 mm²')}{label(257,98,'70 GPa')}{label(257,122,'Area ?')}
    {arrow(69,106,14,106)}{arrow(351,106,406,106)}{label(38,86,'8 kN',red)}{label(381,86,'8 kN',red)}
    {label(210,176,'Sections NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
