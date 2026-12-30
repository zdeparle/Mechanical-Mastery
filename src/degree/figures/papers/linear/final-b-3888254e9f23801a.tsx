import {drawing, ink, paper, wash, red, gray, inside, rect, circle, label, arrow, hatch, coil, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>
const plane=(x:number,y:number,k:number,lo:number,hi:number,a:number,b:number)=> <g>{arrow(x+k*lo,y,x+k*hi,y,gray,true,1.2)}{arrow(x,y-k*a,x,y-k*b,gray,true,1.2)}</g>
const wire=(x:number,y:number,b:number)=><g>{arrow(x,y,b,y,inside,true,1.6)}</g>
const loopNode=(x:number,y:number,t:string)=><g>{circle(x,y,16,wash)}{label(x,y+6,t)}</g>

export default {
  4:drawing("Initial state and two reference directions",
    "Three arrows from the origin show the given directions (1, 2) and (1, −1) together with the initial state (1, 0). Only the original vectors are shown.", 224, <>
    {plane(122,133,51,-1.1,4.2,-1.53,2.37)}{arrow(122,133,173,31,inside,true)}{arrow(122,133,173,184,inside,true)}{arrow(122,133,173,133,red)}{node(122,133)}
    {label(220,32,'(1, 2)',inside)}{label(224,193,'(1, −1)',inside)}{label(250,115,'Start (1, 0)',red)}
  </>),
  9:drawing("Three sensors and the display",
    "Each channel y comes from the same pair of inputs. The display multiplies the outputs y₁, y₂ and y₃ by 2, 1 and c respectively and adds them. Sensor gains remain in the problem matrix.", 216, <>
    {rect(87,39,91,141,wash)}{label(133,98,'Sensor')}{label(133,124,'map')}{label(39,108,'u, v')}{wire(60,102,86)}
    {[57,110,163].map((y,i)=><g key={y}>{wire(178,y,257)}{label(218,y-9,['y₁','y₂','y₃'][i])}{loopNode(275,y,['2','1','c'][i])}{arrow(293,y,351,110+(i-1)*12,inside,true,1.5)}</g>)}
    {loopNode(370,110,'Σ')}{label(278,202,'Weights',gray)}
  </>),
  13:drawing("Seven successive differences",
    "Read the seven sensor numbers in increasing order around the cycle and return to 1. Each arrow stores the value at its head minus the value at its tail. The coordinates of the nodes do not encode measurements.", 285, <>
    {Array.from({length:7},(_,i)=>{const a=2*Math.PI*i/7,b=2*Math.PI*(i+1)/7,x=207+109*Math.sin(a),y=140-109*Math.cos(a),dx=109*(Math.sin(b)-Math.sin(a)),dy=109*(Math.cos(a)-Math.cos(b));return <g key={i}>{arrow(x+.19*dx,y+.19*dy,x+.81*dx,y+.81*dy,inside,true,1.6)}{loopNode(x,y,String(i+1))}</g>})}
    {label(207,113,'Chain')}{label(207,142,'x₈ = x₁',inside)}{label(207,173,'Head − tail',gray)}
  </>),
  14:drawing("Three recorded differences",
    "An arrow records its head coordinate minus its tail coordinate. The three directed readings in millimeters are the raw observations. Positions on the page identify the channels only.", 221, <>
    {arrow(326,149,223,50,inside,true)}{arrow(103,161,320,161,inside,true)}{arrow(197,50,100,149,inside,true)}
    {loopNode(210,38,'x')}{loopNode(339,161,'y')}{loopNode(87,161,'z')}
    {label(304,78,'5 mm',inside)}{label(215,146,'−2 mm',inside)}{label(114,76,'0 mm',inside)}
    {label(209,205,'Head minus tail',gray)}
  </>),
  20:drawing("Joint with three axial springs",
    "One realization has the first anchor to the left, the second below and right and the third straight below the joint. Stiffness labels follow the rows of C. The undeformed lengths are illustrative. The holding force is omitted.", 268, <>
    {hatch(33,42,15,49)}{hatch(167,216,46,13)}
    <g transform="translate(280 186) rotate(53.13)">{hatch(0,-24,14,48)}</g>
    {coil(48,66,190,7,9)}<g transform="translate(190 66) rotate(53.13)">{coil(6,0,150,7,7)}</g>
    <g transform="translate(190 66) rotate(90)">{coil(6,0,150,7,7)}</g>{circle(190,66,8,ink)}{cartAxes(329,85)}
    {label(111,42,'1 · 400')}{label(327,147,'2 · 500')}{label(125,157,'3 · 600')}{label(175,252,'Stiffness in N/mm',gray)}
  </>),
} satisfies Record<number,Drawing>
