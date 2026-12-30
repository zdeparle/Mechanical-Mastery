import {drawing, ink, paper, wash, gray, inside, path, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const surface=(x:number,b:number,y:number)=> <g>{path('M'+x+' '+y+'H'+b,1.5,inside)}{[x+20,b-50].map(k=><g key={k}>{path('M'+k+' '+(y+5)+'h28m-19 5h10',1.2,inside)}</g>)}</g>

export default {
  6:drawing("Offset axis and parabolic region",
    "In a coordinate view the filled arch extends from x = 0 to x = 2 above the horizontal axis. The vertical rotation axis is at x = −1. Both coordinates are in centimeters.", 224, <>
    {xy(155,154,385,19)}{axis(60,17,60,171)}{path('M155 154Q250 -36 345 154Z',1.8,ink,wash)}
    {label(60,199,'x = −1')}{label(155,184,'0')}{label(345,184,'x = 2')}{label(247,39,'2x − x²')}
    {label(247,202,'cm',gray)}
  </>),
  7:drawing("Tank in vertical section",
    "A cone points down. Its rim is 4 m above the tip and has radius 2 m. The tank starts full and finishes with 2 m of water. The outlet is 1 m above the rim.", 307, <>
    {path('M104 80L200 272L296 80',2.4)}{path('M104 80H296 M152 176H248',1.7,inside)}{axis(200,76,200,281)}{span(200,296,60,77,'2 m')}
    {height(48,80,272,103,'4 m')}{height(353,176,272,251,'2 m')}{height(353,32,80,306,'1 m')}
    {path('M297 32H256L248 24 M297 40H252L242 30',2)}{label(207,28,'Outlet',ink,'end')}{label(151,70,'Full',inside)}{label(200,163,'Final',inside)}
  </>),
  11:drawing("Cutting profile below the datum",
    "The tool begins at the origin. Increasing x carries it along a falling curve to x = π/3. The axes have equal scales in centimeters.", 214, <>
    {xy(84,51,372,16)}
    {path(curve(t=>[84+168*t*Math.PI/3,51-168*Math.log(Math.cos(t*Math.PI/3))]),2.4,inside)}
    {path('M259.929 51V167.449',1,gray,'none','5 4')}{node(84,51)}{node(259.929,167.449)}{label(68,75,'0')}{label(260,37,'x = π/3')}{label(340,187,'cm',gray)}
    {label(149,137,'Profile',inside)}{path('M172 127L215 109',1,gray)}
  </>),
  12:drawing("The two windows at equal depth",
    "Both triangular windows run from the surface to depth H. The full width b occurs at the bottom in A and at the surface in B. The faces are shown from the water side.", 236, <>
    {surface(20,399,59)}{path('M116 59L60 185H172Z M248 59H360L304 185Z',1.75,ink,wash)}{height(210,59,185,181,'H')}
    {span(60,172,222,185,'b')}{span(248,360,33,56,'b')}{label(116,146,'A')}{label(304,107,'B')}{label(110,35,'Surface',inside)}
  </>),
} satisfies Record<number,Drawing>
