import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 14H9 M-4 19H4',1.65)}</g>
const dot=(x:number,y:number)=>circle(x,y,3,ink)
const cap=(x:number,y:number,leads=33)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -'+leads+'V-5 M0 5V'+leads,1.8)}{path('M-20 -5H20 M-20 5H20',2.7)}</g>
const resistor=(x:number,y:number,vert=false)=><g transform={'translate('+x+' '+y+') rotate('+(vert?90:0)+')'}>{path('M-36 0H-24L-20 -8L-12 8L-4 -8L4 8L12 -8L20 8L24 0H36',1.8)}</g>
const charge=(x:number,y:number,s:string,c=ink)=><g>{circle(x,y,14,paper,c,2)}{label(x,y+5,s,c)}</g>
const normal=(x:number,y:number,up=true,color=inside)=><g>{circle(x,y,10,paper,color,1.65)}{up?circle(x,y,2.8,color,color):path('M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12',1.8,color)}</g>

export default {
  1:drawing("Unequal charges of opposite sign",
    "On a line increasing to the right, the fixed charge +4q is at the origin and the fixed charge −q is at the positive coordinate d. The line continues on both sides.", 135, <>
    {arrow(20,66,381,66,gray,true,1.3)}{charge(119,66,'+')}{charge(247,66,'−')}
    {label(119,32,'+4q')}{label(247,32,'−q')}{label(119,109,'x = 0')}{label(247,109,'x = d')}{label(398,71,'x',gray)}
  </>),
  2:drawing("Density through the insulating ball",
    "A section through the center identifies R/2 and R. A separate plot shows the given radial charge density decreasing in a straight line to zero at the surface. No point charge is present.", 210, <>
    {circle(101,98,73,wash)}{path('M101 98H174 M137.5 93V103',1.3)}{label(83,103,'O')}{label(137.5,127,'R/2')}{label(186,88,'R')}
    {arrow(251,152,382,152,gray,true,1.3)}{arrow(251,152,251,23,gray,true,1.3)}{path('M251 51L364 152',2.3,inside)}{label(232,55,'ρ₀',inside)}{label(364,173,'R')}{label(397,158,'r',gray)}
    {label(100,193,'Section',gray)}{label(327,35,'Density',inside)}{label(333,196,'Surface',gray)}
  </>),
  6:drawing("Bridge and reference current",
    "A and B are the junctions of two resistor branches between +10 V and ground. The 2 kΩ cross connection runs directly between A and B. Positive current in that resistor is defined toward B.", 278, <>
    {path('M94 57V33H316V57 M94 129V151 M316 129V151 M94 223V239H316V223 M94 140H169 M241 140H316',1.85)}
    {resistor(94,93,true)}{resistor(94,187,true)}{resistor(316,93,true)}{resistor(316,187,true)}{resistor(205,140)}
    {dot(94,140)}{dot(316,140)}{ground(205,239)}
    {label(205,22,'+10 V')}{label(42,99,'2 kΩ')}{label(42,192,'2 kΩ')}{label(366,99,'4 kΩ')}{label(366,192,'1 kΩ')}{label(205,171,'2 kΩ')}
    {label(72,146,'A')}{label(338,146,'B')}{arrow(167,104,244,104,inside,true,1.5)}{label(205,91,'+ I · A to B',inside)}
  </>),
  7:drawing("Hall strip from the +z side",
    "The strip carries conventional current rightward. The magnetic field points out of the page. The positive meter terminal touches the +y edge and the negative terminal the −y edge. Terminal labels are measurement conventions.", 223, <>
    {rect(27,69,250,89,wash)}{arrow(59,113,143,113,inside,true)}{normal(191,113,true)}{path('M252 69V40H346V90 M252 158V190H346V136',1.75)}
    {dot(252,69)}{dot(252,158)}{circle(346,113,23)}{label(346,119,'V')}{label(365,78,'+')}{label(365,159,'−')}
    {label(92,98,'I +x',inside)}{label(190,147,'B +z',inside)}{label(146,53,'+y edge')}{label(146,188,'−y edge')}
  </>),
  8:drawing("Two source positions",
    "The known +8 nC source lies at (0.30, 0.40) m in the first quadrant. Q lies at (−0.20, 0) m left of the field point at the origin. No force directions are assumed.", 248, <>
    {xy(169,183,371,20)}{path('M169 51H268V183',1,gray,'none','4 4')}
    {charge(268,51,'+')}{charge(103,183,'Q')}{node(169,183)}{label(329,56,'+8 nC')}{label(301,93,'(0.30, 0.40) m')}
    {label(100,222,'(−0.20, 0) m')}{label(185,207,'O')}
  </>),
  11:drawing("Two switch positions",
    "In the first interval the capacitor connects to +10 V through 2.0 kΩ. In the second it connects across 4.0 kΩ alone. Its lower plate stays grounded. Each interval lasts one charging time constant.", 217, <>
    {path('M29 78H57 M129 78H172V85 M172 151V175 M265 82V78H368V85 M265 154V175H368V151',1.8)}
    {resistor(93,78)}{resistor(265,118,true)}{cap(172,118)}{cap(368,118)}{node(29,78)}{ground(172,175)}{ground(368,175)}
    {path('M213 15V194',1,gray,'none','4 4')}{label(103,27,'1 · charging')}{label(314,27,'2 · discharge')}{label(34,110,'+10 V')}{label(92,59,'2.0 kΩ')}{label(306,145,'4.0 kΩ')}
  </>),
  12:drawing("Loop normal in the yz plane",
    "Looking from +x, the field points toward the viewer. The normal points in the positive y and z directions with components 0.60 and 0.80. The loop is edge-on. Its outline is schematic.", 251, <>
    {path('M43 89L235 233',5,gray)}{arrow(139,161,223,49,inside,true,1.8)}{path('M139 161H223V49',1.1,gray,'none','4 4')}{node(139,161)}
    {label(229,36,'n',inside)}{label(257,110,'0.80')}{label(202,183,'0.60')}{normal(332,69)}{label(333,113,'B +x',inside)}{label(333,135,'0.40 T',inside)}{cartAxes(52,163,'y','z')}
  </>),
} satisfies Record<number,Drawing>
