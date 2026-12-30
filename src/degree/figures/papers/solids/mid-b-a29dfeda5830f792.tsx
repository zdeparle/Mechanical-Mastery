import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, span, hatch, coil, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const fixed=(y:number,x=56)=> <g>{hatch(x-16,y-48,16,80)}{path('M'+x+' '+(y-48)+'v80',2.4)}</g>
const steel=(x:number,y:number,b:number,h:number)=> <g>{rect(x,y-h/2,b-x,h,wash)}{axis(x-5,y,b+5,y)}</g>
const station=(x:number,y:number,n:string)=> <g>{path('M'+x+' '+y+'v9',1,gray)}{label(x,y+32,n)}</g>

export default {
  1:drawing("Two covers on a splice",
    "Edge view with the covers drawn at different levels. One bond has a 30 by 50 mm patch carrying 60% of the load. The opposite patch measures 25 by 32 mm and carries the balance. Lengths and thicknesses are schematic.", 217, <>
    {rect(81,91,191,29,wash)}{rect(150,68,213,21,paper)}{rect(199,122,164,21,paper)}{path('M150 90H272 M199 121H272',3.2,inside)}
    {arrow(80,105,19,105)}{arrow(363,79,401,79)}{arrow(363,132,393,132)}{label(50,88,'28 kN',red)}
    {path('M178 90L157 43 M212 122L190 161',1.2,inside)}{label(153,32,'30 × 50 mm · 60%',inside)}{label(180,185,'25 × 32 mm',inside)}
    {label(323,203,'Edge view · NTS',gray)}
  </>),
  3:drawing("Heating along a bar",
    "At the fixed end the temperature rise is zero. It increases linearly to 40 K at the sliding end. The horizontal bar below the graph is in its reference position.", 222, <>
    {arrow(76,105,76,15,gray,true,1.3)}{arrow(76,105,381,105,gray,true,1.3)}{path('M76 105L338 31',2.1,inside)}
    {path('M338 31V129',1,gray,'none','4 4')}{label(201,31,'ΔT',inside)}{label(370,35,'40 K',inside)}{label(54,110,'0')}{label(397,111,'x',gray)}
    {hatch(59,121,17,52)}{rect(76,134,262,25,wash)}{circle(320,165,6)}{path('M291 171H350',1.6)}
    {label(76,201,'Fixed')}{label(320,201,'Slide')}
  </>),
  4:drawing("Three rods above a rigid bar",
    "The rods at x = 0, 1 and 3 m have axial stiffnesses 10, 30 and 20 kN/mm. A 15 kN force acts downward at x = 2 m. The lateral guide is omitted. This is the undeformed configuration.", 225, <>
    {hatch(27,48,369,14)}{[51,157,369].map((x,i)=><g key={x}>{path('M'+x+' 62V150',3,inside)}{label(x,35,['10 kN/mm','30 kN/mm','20 kN/mm'][i],inside)}</g>)}
    {beam(51,369,160)}{arrow(263,81,263,145)}{label(310,106,'15 kN',red)}
    {[51,157,263,369].map((x,i)=><g key={x}>{station(x,169,String(i)+' m')}</g>)}
  </>),
  5:drawing("Tube transverse section",
    "The outside diameter of the circular tube is 32 mm and its concentric bore is 24 mm in diameter. Both dimensions span opposite edges of the appropriate circle.", 255, <>
    {circle(203,112,88,wash)}{circle(203,112,66)}{axis(203,15,203,213)}{axis(98,112,309,112)}
    {span(137,269,112,112,'Ø24 mm')}{span(115,291,236,112,'Ø32 mm')}
  </>),
  6:drawing("Two gauge levels",
    "A lower gauge sits 10 mm above the bottom, the upper one 50 mm above it. Their respective readings are +300 and −100 microstrain. The outer depth is illustrative.", 242, <>
    {rect(145,25,137,181,wash)}{path('M123 206H313',2.1)}
    {height(74,56,206,139,'50 mm')}{height(351,176,206,286,'10 mm')}
    {[56,176].map((y,i)=><g key={y}>{path('M145 '+y+'h27 M255 '+y+'H282',1.2,inside,'none','5 4')}{label(213,y+5,i?'+300 με':'−100 με',inside)}</g>)}
    {label(213,230,'Bottom face',gray)}
  </>),
  7:drawing("Box section and flange readings",
    "Both marked seams connect the top flange to the webs. At the first station the top flange carries 55 kN in compression. A station 400 mm farther along reads 31 kN in compression. The two views are schematic.", 223, <>
    {rect(29,67,112,12,wash)}{rect(29,79,12,84,wash)}{rect(129,79,12,84,wash)}{rect(29,163,112,12,wash)}
    {path('M29 79H41 M129 79H141',3,inside)}{path('M35 77L54 40 M135 77L116 40',1.2,inside)}{label(86,28,'Seams',inside)}
    {rect(179,98,221,21,wash)}{axis(213,79,213,145)}{axis(365,79,365,145)}{label(213,70,'55 kN')}{label(365,70,'31 kN')}{label(289,42,'Compression')}
    {span(213,365,166,146,'400 mm')}{label(86,208,'Section',gray)}{label(289,208,'Top flange',gray)}
  </>),
  9:drawing("Rod and spring in one opening",
    "The clamped rod and spring fit exactly between fixed supports. Their axial stiffnesses are 60 and 20 kN/mm respectively. The 0.36 mm value is the free growth the rod would have if released.", 175, <>
    {hatch(31,37,16,86)}{hatch(373,37,16,86)}{steel(47,79,204,27)}{coil(204,79,373,6,12)}{path('M204 60V98',2.3)}
    {label(124,46,'Rod')}{label(288,46,'Spring')}{label(124,120,'60 kN/mm')}{label(288,120,'20 kN/mm')}{label(209,156,'Free rod growth 0.36 mm',gray)}
  </>),
  10:drawing("Two torsional spans",
    "A 0.50 m span is fixed to the wall. It joins the 0.80 m span at the positive 180 N·m couple. The unknown tip couple is at the free end. Rigidity labels are GJ in N·m².", 197, <>
    {fixed(102,51)}{steel(51,100,181,25)}{steel(181,100,389,25)}{path('M181 51V82 M389 51V81',1.2,red)}
    {label(181,39,'+180 N·m',red)}{label(356,39,'Tip T?',red)}{label(114,106,'3000')}{label(284,106,'2400')}{span(51,181,148,117,'0.50 m')}{span(181,389,148,117,'0.80 m')}{label(218,184,'GJ in N·m²',gray)}
  </>),
  11:drawing("Cuts at a flange junction",
    "The broad upper flange meets a narrower web. One highlighted cut lies just inside the flange, the second just inside the web. Their spacing is enlarged. No edge fields are represented.", 204, <>
    {path('M82 25H275V62H195V143H275V180H82V143H162V62H82Z',1.85,ink,wash)}
    {path('M82 55H275 M162 69H195',2.3,inside)}{path('M276 55L304 38H327 M196 69L304 102H327',1.2,inside)}
    {label(362,44,'Flange',inside)}{label(354,108,'Web',inside)}
  </>),
  12:drawing("Leaf section and neutral-line marks",
    "In section the width is 25 mm and the thickness 4 mm. The dashed axis runs parallel to the width. Two marks are shown 200 mm apart along an undeformed neutral line at a different scale.", 223, <>
    {rect(73,55,225,36,wash)}{axis(45,73,324,73)}{span(73,298,35,53,'25 mm')}{height(359,55,91,298,'4 mm')}
    {axis(37,146,384,146)}{path('M58 132V161 M362 132V161',2.3,inside)}
    {span(58,362,179,162,'200 mm')}{label(208,119,'Neutral line · NTS',gray)}{label(208,210,'Relative rotation 0.060 rad',inside)}
  </>),
} satisfies Record<number,Drawing>
