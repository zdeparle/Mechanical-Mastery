import {drawing, ink, paper, wash, red, gray, motion, inside, path, circle, label, arrow, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const orbit=(x:number,y:number,a:number,b:number,color=ink)=>path('M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 0 '+(2*a)+' 0a'+a+' '+b+' 0 1 0 '+(-2*a)+' 0Z',1.6,color)

export default {
  1:drawing("Axes of the two sensors",
    "Sensor a points along positive x. The direction of sensor b has components three fifths right and four fifths up. Signed readings of 4 and 6 m/s are recorded on those axes.", 230, <>
    {path('M73 171H175V35',1.2,gray,'none','4 4')}{arrow(73,171,175,35,inside,true)}{arrow(73,171,243,171,inside,true)}{node(73,171)}
    {label(190,28,'b',inside)}{label(260,177,'a',inside)}{label(129,194,'3',gray)}{label(190,111,'4',gray)}
    {label(317,66,'b reads 6 m/s')}{label(317,96,'a reads 4 m/s')}{label(213,218,'Direction ratios',gray)}
  </>),
  3:drawing("Two projections of the guide",
    "A single path from u = 0 to u = 1 is shown separately in the xy and xz planes. Both views use one meter scale. No equal-time subdivisions are implied.", 231, <>
    {[61,250].map((x,i)=><g key={x}>{arrow(x,165,x+114,165,gray,true,1.2)}{arrow(x,165,x,17,gray,true,1.2)}
    {path(curve(u=>[x+102*(u-u**3/3),165-102*(i?u+u**3/3:u**2)]),2.1,inside)}
    {node(x,165)}{node(x+68,i?29:63)}{label(x-17,28,i?'z':'y',gray)}{label(x+129,171,'x',gray)}{label(x+43,190,'u = 0')}{label(x+113,i?36:65,'u = 1')}</g>)}
    {label(203,219,'Speed 0.500 m/s',motion)}
  </>),
  4:drawing("Probe station on the dome",
    "The dome’s footprint is elliptical. The probe varies y on the line x = 2 mm and the marked reading is at y = 3 mm. The plan gives no height information.", 266, <>
    {orbit(172,131,76,114)}{arrow(51,131,337,131,gray,true,1.3)}{arrow(172,246,172,9,gray,true,1.3)}
    {path('M210 32.273V229.727',2.15,inside)}{circle(210,74,4,red,red)}{path('M216 71L278 46H289',1.1,gray)}{label(347,51,'y = 3 mm',red)}
    {label(342,215,'x = 2 mm',inside)}{path('M215 211H292',1.1,inside)}{label(120,26,'y',gray)}{label(351,137,'x',gray)}{label(58,42,'Plan')}
  </>),
  7:drawing("Coated region in the plane",
    "The shaded lens sits above the parabola y = x² and below the line y = 2x. The local coating response varies over the region. Both coordinate axes use one common scale.", 258, <>
    {xy(125,211,320,17)}{path('M125 211L211 39Q168 211 125 211Z',1.8,inside,wash)}
    {label(110,91,'y = 2x')}{path('M140 94L178 105',1,gray)}{label(267,131,'y = x²')}{path('M231 130L184 130',1,gray)}
    {label(127,236,'O')}{label(291,184,'Coating',inside)}{path('M253 176L168 146',1,inside)}
  </>),
} satisfies Record<number,Drawing>
