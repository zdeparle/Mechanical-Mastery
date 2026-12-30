import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, coil, type Drawing} from '../../Ink'

const dot=(x:number,y:number)=>circle(x,y,3,ink)
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const coupling=(x:number,y:number)=><g>{rect(x,y-25,38,50,wash,ink,4)}{circle(x+19,y,8)}{axis(x+8,y,x+30,y)}</g>
const layers=(x:number,y:number,a:number,b:number,c:number)=><g>{rect(x,y,a,c,wash)}{rect(x+a,y,b,c,paper)}{path('M'+(x+a)+' '+y+'v'+c,2.15,inside)}</g>
const maxwell=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{coil(0,0,130,7,11)}{dot(130,0)}{path('M130 0H169 M169 -20V20 M169 -20H224 M169 20H224 M202 -15V15 M202 0H278',1.85)}</g>
const fibers=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{rect(0,0,210,83,wash)}{[14,32,50,68].map(a=><g key={a}>{path('M0 '+a+'H210',3,inside)}</g>)}</g>

export default {
  1:drawing("Specimen and test train",
    "The crosshead moves by 1.00 mm under 14.4 kN. The coupon originally has a 50.0 mm gauge section with area 32.0 mm². Grip and frame motion is part of the total travel. Dimensions other than gauge length are schematic.", 222, <>
    {path('M59 90H101L121 103H283L303 90H358V146H303L283 133H121L101 146H59Z',1.6,ink,wash)}
    {hatch(41,79,49,78)}{hatch(323,79,49,78)}{arrow(372,118,408,118)}
    {path('M132 99V137 M272 99V137',1.45,inside)}{span(132,272,69,98,'50.0 mm')}
    {label(202,124,'32.0 mm²')}{label(367,65,'14.4 kN',red)}
    {label(209,28,'Initial gauge',inside)}{label(211,196,'Crosshead travel 1.00 mm',motion)}
  </>),
  3:drawing("One repeated loading record",
    "The first segment contains 6000 cycles at its specified load, the second 9000 at a different load. The two separate life ratings are marked below. Widths encode cycle counts in this record only.", 188, <>
    {layers(35,39,140,210,64)}{label(105,77,'6000')}{label(278,77,'9000')}{label(210,25,'Cycles applied')}
    {label(105,133,'150,000',inside)}{label(278,133,'450,000',inside)}{label(210,166,'Rated lives in cycles',inside)}
  </>),
  5:drawing("Sheet and transverse strip",
    "An arrow marks the rolling direction. A narrow strip is cut across that direction. Supplied properties are the rolling-direction modulus of 48 GPa and the transverse tensile strength of 420 MPa.", 225, <>
    {rect(32,54,226,128,wash)}
    {rect(176,54,31,128,paper,inside)}{arrow(49,114,147,114,motion,true)}{label(137,34,'Rolling direction',motion)}
    {label(99,147,'48 GPa')}{path('M208 91H278',1.3,inside)}{label(339,96,'Strip',inside)}
    {label(329,141,'Strength')}{label(329,165,'420 MPa')}{label(210,209,'Sheet plan',gray)}
  </>),
  6:drawing("Insert attached to a frame",
    "The frame and ceramic share attachment points. The frame coefficient is 11 μm/(m·K) and that of the insert is 6 μm/(m·K). Both start stress free and undergo the same 50 K rise.", 232, <>
    {rect(57,51,306,115,wash,ink,5)}{rect(84,79,252,59,paper)}
    {rect(84,95,252,27,paper,inside)}
    {label(210,33,'Temperature rise 50 K')}{label(210,71,'Frame 11')}{label(210,115,'Insert 6',inside)}
    {label(210,202,'Coefficients in μm/(m·K)',gray)}
  </>),
  8:drawing("Bonded coupon and end plates",
    "An aligned fiber coupon is held between rigid end plates. Parallel lines denote continuous fibers. Loading is along their common span. The number and thickness of the lines are schematic.", 179, <>
    {fibers(105,46)}{hatch(87,37,18,101)}{hatch(315,37,18,101)}
    {axis(24,87,87,87)}{axis(333,87,396,87)}
    {label(210,28,'Rigid end plates')}{label(210,160,'Axial load · Fiber direction',inside)}
  </>),
  13:drawing("Two temperature stages and a reference",
    "The test starts at diffusivity D for 90 minutes and continues at 4D for 30 minutes. A separate reference runs at D for 60 minutes. Widths share the same time scale.", 202, <>
    {label(71,62,'Test')}{layers(115,32,207,69,47)}
    {label(217,62,'D')}{label(357,62,'4D',inside)}
    {label(218,103,'90 min')}{label(357,103,'30 min')}
    {label(57,154,'Reference')}{rect(115,123,138,47,wash)}
    {label(185,153,'D')}{label(318,154,'60 min')}
  </>),
  15:drawing("Mass composition stations",
    "Alpha, the bulk sample and beta have solute contents of 10, 34 and 70 wt%, respectively. The axis represents composition only. Neither the phase masses nor section areas are indicated.", 155, <>
    {path('M24 75H393',1.25,gray)}
    {[10,34,70].map((p,i)=><g key={p}>{reading(31+4.85*p,75,i!==1)}{label(31+4.85*p,48,['α','Bulk','β'][i])}{label(31+4.85*p,107,String(p))}</g>)}
    {label(208,136,'Solute in wt%',gray)}
  </>),
  16:drawing("Stress range and crack depth",
    "Two diagrammatic cracks are measured inward from an edge. At the reference point the depth is 0.50 mm with a range of 80 MPa. The comparison depth is 1.125 mm with a range of 60 MPa. Only the nearby surface is shown.", 216, <>
    {[110,307].map((x,i)=><g key={i}>{rect(x-67,60,134,133,wash,wash)}{path('M'+(x-67)+' 60h134',1.9)}
    {path('M'+x+' 60v'+(i?99:44),3,inside)}
    {label(x,33,i?'Δσ 60 MPa':'Δσ 80 MPa')}{label(x,i?181:130,i?'1.125 mm':'0.50 mm',inside)}</g>)}
  </>),
  17:drawing("Three marks on a logarithmic axis",
    "On this logarithmic time axis the first and last marks read 0.20 s and 125 s. The unknown mark is 40% of the horizontal distance from the first toward the last.", 165, <>
    {path('M30 91H393',1.3,gray)}{span(58,180,49,86,'40%')}
    {reading(58,91)}{reading(180,91,false)}{reading(363,91)}
    {label(58,119,'0.20 s')}{label(180,119,'?')}{label(363,119,'125 s')}{label(210,147,'Log time',gray)}
  </>),
  18:drawing("Series element during the hold",
    "One spring and one viscous dashpot are connected in series. Arrows mark tensile loading during the hold. No deformation or unloaded configuration is indicated.", 139, <>
    {maxwell(71,72)}{arrow(71,72,15,72)}{arrow(349,72,405,72)}
    {label(138,41,'Spring')}{label(269,35,'Dashpot')}{label(210,119,'Tension held',red)}
  </>),
  20:drawing("Member under a mass budget",
    "A 0.60 m member and its fittings share a total allowance of 0.320 kg. The fittings together account for 0.050 kg and 0.015 mm/kN. The arrows show an unknown tensile force.", 230, <>
    {rect(108,68,204,36,wash)}{coupling(70,86)}{coupling(312,86)}
    {arrow(70,86,15,86)}{arrow(350,86,405,86)}
    {span(108,312,37,62,'0.60 m')}{path('M89 117V136H331V117',1.25,inside)}
    {label(210,162,'Fittings · 0.050 kg',inside)}{label(210,186,'0.015 mm/kN',inside)}{label(210,214,'Total budget 0.320 kg')}
  </>),
} satisfies Record<number,Drawing>
