import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, span, hatch, type Drawing} from '../../Ink'

const lattice=(x:number,y:number,fcc=false)=><g transform={'translate('+x+' '+y+')'}>{path('M0 126L31 100H123 M31 100V8',1.2,gray,'none','4 4')}{path('M0 34H92V126H0Z M0 34L31 8H123V100L92 126 M92 34L123 8',1.65)}{[[0,34],[92,34],[0,126],[92,126],[31,8],[123,8],[31,100],[123,100]].map(([a,b],i)=><g key={i}>{circle(a,b,6,paper,i===6?gray:ink,1.8)}</g>)}{(fcc?[[46,80],[77,54],[61.5,21],[61.5,113],[15.5,67],[107.5,67]]:[[61.5,67]]).map(([a,b],i)=><g key={i}>{circle(a,b,5.5,inside,inside)}</g>)}</g>

export default {
  6:drawing("Optical marker channels",
    "For one absorbed photon at 480 nm the marker emits 0.80 photons on average at 640 nm. A separate nonradiative channel carries the remaining energy. Arrows show the channels only.", 196, <>
    {rect(161,44,98,68,wash,ink,7)}{label(210,84,'Marker')}
    {arrow(24,78,160,78,inside,true)}{arrow(260,78,394,78,inside,true)}{arrow(210,112,210,155,gray,true)}
    {label(88,34,'1 photon')}{label(88,57,'480 nm',inside)}{label(331,34,'0.80 mean')}{label(331,57,'640 nm',inside)}
    {label(210,179,'Nonradiative')}
  </>),
  7:drawing("Isolated reservoir and material",
    "The reservoir remains at 360 K and the material starts at 300 K. Its heat capacity is 150 J/K. The surrounding dashed boundary encloses both and permits no external heat or work.", 179, <>
    {path('M19 36H401V159H19Z',1.25,gray,'none','5 5')}{label(210,24,'Isolated pair',gray)}
    {rect(47,57,163,81,wash,ink,3)}{rect(210,57,163,81,paper,ink,3)}
    {label(128,90,'Reservoir')}{label(128,116,'360 K')}
    {label(292,90,'Start 300 K')}{label(292,116,'150 J/K')}
  </>),
  8:drawing("Two equally weighted contributors",
    "The first contributor assigns a single bond and negative charge to the left oxygen and a double bond and zero charge to the right. The second reverses the assignment. X denotes the same center in both.", 168, <>
    {[109,311].map((x,i)=><g key={i} transform={'translate('+x+' 85)'}>{label(0,-52,i?'Second':'First')}{label(0,6,'X')}
    {[-1,1].map(d=>{const single=i===0?d===-1:d===1;return <g key={d}>{path('M'+(d*15)+' '+(single?0:-4)+'h'+(d*32)+(single?'':'m0 8h'+(-d*32)),2)}{label(d*62,6,single?'O⁻':'O')}{label(d*48,45,single?'Single':'Double',gray)}</g>})}</g>)}
  </>),
  10:drawing("Two cubic site patterns",
    "An oblique view of the reference cube shows corners and face centers. The comparison cube has corner sites and one body center. Both use the same lattice edge. Dots mark sites rather than atomic sizes.", 213, <>
    {lattice(42,41,true)}{lattice(244,41)}
    {label(110,26,'Reference')}{label(311,26,'Comparison')}{label(110,196,'Face centers',inside)}{label(311,196,'Body center',inside)}
  </>),
  15:drawing("Thermal equilibrium of three bodies",
    "A hot 100 g sample meets 200 g of liquid and a container. The liquid and container both start at 300 K. The sample starts at 360 K. All end at 306 K in an insulated model.", 228, <>
    {label(210,26,'Before contact')}{rect(20,48,132,104,wash,ink,3)}
    {label(86,79,'Sample')}{label(86,105,'100 g')}{label(86,132,'360 K')}
    {rect(179,48,222,104,wash,ink,6)}{rect(193,89,194,48,paper,ink,3)}
    {label(290,75,'Container 100 J/K')}{label(290,119,'Liquid 200 g')}{label(290,176,'Both 300 K')}
    {path('M22 190H399',1.1,gray)}{label(210,214,'Equilibrium 306 K',inside)}
  </>),
  20:drawing("Heat flow through a spacer",
    "The ceramic spacer has an area of 0.0060 m² perpendicular to 120 W of steady heat flow. The two interfaces jointly contribute 0.010 K/W. Thickness t is unknown and shown schematically.", 244, <>
    {hatch(101,65,26,107)}{hatch(293,65,26,107)}{rect(127,65,166,107,wash)}
    {path('M127 65V172 M293 65V172',3,inside)}{span(127,293,37,62,'t')}
    {arrow(19,118,99,118,red,true)}{arrow(321,118,401,118,red,true)}
    {label(59,99,'120 W',red)}{label(210,109,'Ceramic')}{label(210,137,'0.0060 m²')}
    {path('M127 177V194H293V177',1.45,inside)}{label(210,221,'Interfaces together 0.010 K/W',inside)}
  </>),
} satisfies Record<number,Drawing>
