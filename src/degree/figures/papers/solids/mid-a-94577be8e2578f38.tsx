import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>
const fixed=(y:number,x=56)=> <g>{hatch(x-16,y-48,16,80)}{path('M'+x+' '+(y-48)+'v80',2.4)}</g>
const steel=(x:number,y:number,b:number,h:number)=> <g>{rect(x,y-h/2,b-x,h,wash)}{axis(x-5,y,b+5,y)}</g>

export default {
  1:drawing("Scarf joint in compression",
    "A centered 36 kN compression acts along the horizontal strut. The oblique glue line has a normal angled 60° above the axis. The transverse area is 375 mm². Only the normal direction is marked.", 209, <>
    {rect(86,92,248,82,wash)}{axis(66,133,363,133)}{path('M138.986 92L281.014 174',2.6,inside)}
    {arrow(209.99,133,267.49,33.407,gray,true)}{arrow(22,133,86,133)}{arrow(398,133,334,133)}
    {path('M272 133A62 62 0 0 0 241 79.306',1.3,gray)}
    {label(300,31,'Normal',gray)}{label(299,83,'60°')}{label(50,118,'36 kN',red)}{label(369,118,'36 kN',red)}
    {label(135,67,'Glue',inside)}{path('M149 70L177 114',1.1,inside)}{label(208,198,'A = 375 mm²')}
  </>),
  2:drawing("Relative movements of the marks",
    "A is 60 mm to the right of O and moves up by 0.120 mm. B is 40 mm above O and moves right by 0.120 mm. The movement arrows use an enlarged scale.", 257, <>
    {path('M108 64V196H306 M108 181H123V196',1.7)}{arrow(306,196,306,139,motion)}{arrow(108,64,165,64,motion)}{node(306,196)}{node(108,64)}{node(108,196)}
    {label(92,199,'O')}{label(325,202,'A')}{label(90,64,'B')}{label(138,42,'0.120 mm',motion)}{label(306,124,'0.120 mm',motion)}
    {height(49,64,196,79,'40 mm')}{span(108,306,241,205,'60 mm')}{cartAxes(312,75)}
  </>),
  3:drawing("A tie with two sections",
    "The left 400 mm section has area 200 mm². The right 600 mm section has area 300 mm² and is the only one cooled. A tensile force of 12 kN is maintained. Transverse dimensions are schematic.", 200, <>
    {steel(74,101,182,34)}{steel(182,101,344,48)}{arrow(74,101,15,101)}{arrow(344,101,403,101)}
    {label(41,84,'12 kN',red)}{label(377,84,'12 kN',red)}{label(127,107,'200 mm²')}{label(264,107,'300 mm²')}{label(261,53,'ΔT = −30 K',inside)}
    {span(74,182,165,131,'400 mm')}{span(182,344,165,131,'600 mm')}{label(210,192,'Sections NTS',gray)}
  </>),
  4:drawing("Rail with a translation guide",
    "Two wires carry a horizontal rail. Wire A is twice as stiff as B. A vertical guide at the right allows translation while preventing rotation. The added force is halfway between the wires.", 195, <>
    {hatch(35,18,283,14)}{path('M71 32V142 M279 32V142',2.25,inside)}{beam(57,350,155)}{path('M342 52V173 M362 52V173',2,gray)}{rect(335,114,34,52,paper,ink,3)}
    {arrow(175,58,175,140)}{label(110,69,'A · 2k')}{label(239,69,'B · k')}{label(191,76,'P',red)}
    {label(351,32,'Guide')}{label(174,184,'Rigid rail',gray)}
  </>),
  5:drawing("Internal torque along the tube",
    "A straight torque trace rises from 40 N·m at the left marker to 160 N·m at the second. Both signs are positive. The marker spacing is 0.80 m.", 202, <>
    {arrow(107,161,107,13,gray,true,1.3)}{arrow(107,161,382,161,gray,true,1.3)}{path('M107 130L342 37',2.4,inside)}
    {path('M107 37H342V161',1.15,gray,'none','5 4')}{node(107,130)}{node(342,37)}
    {label(53,43,'160 N·m')}{label(57,135,'40 N·m')}{label(106,188,'0')}{label(342,188,'0.80 m')}{label(397,167,'x',gray)}
  </>),
  6:drawing("Two bonded materials",
    "The upper strip is 10 mm deep with modulus 180 GPa. The lower strip has the same width, a depth of 20 mm and modulus 60 GPa. The height datum is the bottom face.", 219, <>
    {rect(104,32,192,50,wash)}{rect(104,82,192,100,paper)}{path('M104 82H296',2.4,inside)}
    {height(351,32,82,299,'10 mm')}{height(351,82,182,299,'20 mm')}{label(200,63,'180 GPa')}{label(200,137,'60 GPa')}
    {arrow(55,182,55,41,gray,true,1.4)}{label(55,25,'y',gray)}{label(56,204,'0')}{path('M63 182H101',1,gray)}
  </>),
  9:drawing("Distributed axial pull",
    "The rod is fixed at x = 0 and free at x = 900 mm. The rightward arrows represent an axial load per length increasing linearly from zero to 12 N/mm. No point force acts at the tip.", 191, <>
    {fixed(117,64)}{rect(64,91,300,31,wash)}
    {[1,2,3,4,5].map(i=><g key={i}>{arrow(64+60*i-i*11,106,64+60*i,106,red,false,1.6)}</g>)}
    {label(227,25,'Rightward load per length',red)}{label(64,59,'0',red)}{label(327,73,'12 N/mm',red)}{span(64,364,169,127,'900 mm')}
  </>),
  10:drawing("Two spacers in a fixed opening",
    "Metal occupies the left 500 mm and ceramic the right 300 mm. Their ends fit exactly between rigid walls before the common temperature rise. The widths are schematic.", 195, <>
    {hatch(35,40,15,82)}{hatch(370,40,15,82)}{rect(50,60,200,42,wash)}{rect(250,54,120,54,paper)}{path('M250 60V102',2.5,inside)}
    {label(149,88,'Metal')}{label(310,88,'Ceramic')}{label(205,28,'Both warm by 40 K',inside)}{span(50,250,153,114,'500 mm')}{span(250,370,153,114,'300 mm')}{label(204,185,'Sections NTS',gray)}
  </>),
  12:drawing("Probe search region",
    "The beam section is 40 mm wide and 90 mm deep. The dashed horizontal marks the neutral axis. The probe lies somewhere in the upper half and reads 3.2 MPa in magnitude.", 260, <>
    {rect(104,30,84,189,paper)}{rect(104,30,84,94.5,wash,inside)}{axis(85,124.5,273,124.5)}
    {height(45,30,219,102,'90 mm')}{span(104,188,245,222,'40 mm')}{label(309,130,'Neutral axis',gray)}
    {path('M166 65H231',1,inside)}{label(306,61,'Probe half',inside)}{label(306,86,'3.2 MPa',inside)}
  </>),
} satisfies Record<number,Drawing>
