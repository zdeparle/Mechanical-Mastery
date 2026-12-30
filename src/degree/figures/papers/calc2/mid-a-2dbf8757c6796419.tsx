import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const surface=(x:number,b:number,y:number)=> <g>{path('M'+x+' '+y+'H'+b,1.5,inside)}{[x+20,b-50].map(k=><g key={k}>{path('M'+k+' '+(y+5)+'h28m-19 5h10',1.2,inside)}</g>)}</g>

export default {
  6:drawing("Template and horizontal axis",
    "The shaded template lies between the square-root curve and the line y = x from zero to one. The axis at y = 3 lies above both boundaries. Horizontal and vertical scales differ.", 260, <>
    {xy(76,219,370,14)}{axis(86,39,374,39)}{label(225,28,'y = 3',gray)}{path('M76 219Q76 189 321 159Z',1.8,ink,wash)}
    {path('M321 159V219',1,gray,'none','4 4')}{label(321,242,'1')}{label(60,241,'0')}
    {path('M129 153L146 187 M264 186L250 176',1.2,gray)}{label(119,140,'y = √x')}{label(291,202,'y = x')}{label(212,100,'Scales differ',gray)}
  </>),
  7:drawing("Hatch seen from the water",
    "A horizontal free surface sits above a vertical trapezoid. Its top edge is 1 m wide and 2 m below the surface. Its bottom edge is 3 m wide at depth 4 m. The centered orientation is illustrative.", 284, <>
    {surface(24,397,37)}{label(212,23,'Free surface',inside)}
    {path('M184 137H234L284 237H134Z',1.8,ink,wash)}{span(184,234,107,137,'1 m')}{span(134,284,268,237,'3 m')}
    {height(75,37,137,177,'2 m')}{height(351,37,237,292,'4 m')}{label(209,207,'Hatch')}
  </>),
  11:drawing("Wire between two stations",
    "A wire follows a smooth increasing curve between x = 1 m and x = 2 m. Dotted vertical lines mark the stations. Both axes have the same scale.", 274, <>
    {xy(55,228,381,15)}{path('M170 228V151.333 M285 228V45.917',1,gray,'none','5 4')}
    {path(curve(t=>[55+115*(1+t),228-115*((1+t)**3/6+1/(2+2*t))]),2.4,inside)}{node(170,151.333)}{node(285,45.917)}
    {label(170,255,'x = 1 m')}{label(285,255,'x = 2 m')}{label(132,87,'Wire',inside)}{path('M157 92L207 143',1.15,gray)}
  </>),
  12:drawing("Density along a horizontal bar",
    "The bar extends 6 m. Above it a straight line shows the mass per length increasing from λ₀ at the left to 3λ₀ at the right. The support location is intentionally open.", 231, <>
    {arrow(79,133,79,16,gray,true,1.3)}{arrow(79,133,380,133,gray,true,1.3)}{path('M79 102L343 40',2.2,inside)}
    {path('M79 40H343V148 M79 133V148',1.2,gray,'none','4 4')}{label(49,107,'λ₀',inside)}{label(46,45,'3λ₀',inside)}
    {label(394,138,'x',gray)}{label(195,26,'Line density')}{rect(79,149,264,15,wash)}{span(79,343,206,165,'6 m')}
  </>),
} satisfies Record<number,Drawing>
