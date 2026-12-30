import {drawing, ink, paper, wash, gray, motion, inside, path, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const orbit=(x:number,y:number,a:number,b:number,color=ink)=>path('M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 0 '+(2*a)+' 0a'+a+' '+b+' 0 1 0 '+(-2*a)+' 0Z',1.6,color)

export default {
  1:drawing("Tracer above a horizontal plane",
    "A vertical section through the center shows a sphere of radius 3 m. The shaded tracer region lies above the horizontal line z = 1 m. The concentration varies with elevation.", 262, <>
    {circle(152,132,105,'none',gray)}{path('M53.005 97A105 105 0 0 1 250.995 97Z',1.8,inside,wash)}
    {arrow(152,243,152,13,gray,true,1.3)}{label(114,26,'z',gray)}{node(152,132)}{label(134,123,'O')}
    {path('M152 132L65.989 192.227 M252 97H283',1.2,gray)}{label(338,102,'z = 1 m',inside)}{label(193,185,'R = 3 m')}{path('M152 174L106 164',1.1,gray)}
  </>),
  4:drawing("Sheet in the positive quadrant",
    "A triangular sheet lies in the first quadrant and meets the sloping boundary x + y = 2. The material density is 6x kg/m² when x is entered in meters.", 244, <>
    {xy(85,198,360,17)}{path('M85 198V42L241 198Z',1.9,inside,wash)}{label(66,217,'O')}{label(262,94,'x + y = 2')}
    {path('M211 98L157 114',1.2,gray)}{label(302,147,'6x kg/m²',inside)}{label(283,225,'m',gray)}
  </>),
  5:drawing("Independent routes from right to left",
    "Both trips start at (3, 0) and end at (−3, 0). One follows the upper half of the ellipse and the other the lower half. Neither arrow indicates a return journey.", 264, <>
    {axis(20,129,400,129)}{axis(210,55,210,201)}{orbit(210,129,144,96)}
    {path('M200 33L214 27V39Z M200 225L214 219V231Z',1,motion,motion)}
    {node(66,129)}{node(354,129)}{label(109,111,'(−3, 0)')}{label(316,111,'(3, 0)')}{label(107,157,'End')}{label(312,157,'Start')}
    {label(210,65,'Upper',motion)}{label(210,203,'Lower',motion)}
  </>),
  6:drawing("Clockwise trace around the region",
    "The curve y = x² and the straight edge y = x meet at the origin and (1, 1). The boundary is followed clockwise. Coordinates share a common scale.", 244, <>
    {xy(107,195,351,16)}{path('M107 195L269 33Q188 195 107 195Z',1.9,ink,wash)}
    {path('M189 113L174 119L183 128Z M188 154.5L193 139.5L203 149.5Z',1,motion,motion)}
    {label(122,99,'y = x')}{label(302,146,'y = x²')}{path('M143 104L173 129 M265 139L209 132',1.1,gray)}
    {label(80,213,'O')}{label(309,25,'(1, 1)')}{label(211,228,'Clockwise',motion)}
  </>),
  8:drawing("Wall of an open frustum",
    "Horizontal circular rims at z = 1 and z = 3 bound the tapered side. Its radius equals z and only the side is included. The centerline is the z axis.", 259, <>
    {orbit(177,65,132,34)}{path('M49.776 74.063L134.592 153.052A44 11.333 0 0 0 219.408 153.052L304.224 74.063',1.9,inside)}
    {path('M134.592 153.052A44 11.333 0 1 1 219.408 153.052',1.2,gray,'none','4 4')}{axis(177,14,177,235)}
    {label(158,27,'z',gray)}{path('M310 65H329 M226 150.031H327',1.1,gray)}
    {label(363,71,'z = 3')}{label(363,156,'z = 1')}{label(74,174,'Wall',inside)}{path('M92 162L117 137',1.1,inside)}
  </>),
  9:drawing("Spiral in plan",
    "The plan shows x and y from the given path over an illustrative interval containing t = ln 2. Elevation z also changes and is omitted. The marked point is the requested station.", 252, <>
    {xy(99,204,338,17)}{path(curve(u=>[99+65*Math.exp(1.1*u)*Math.cos(1.1*u),204-65*Math.exp(1.1*u)*Math.sin(1.1*u)]),2,inside)}{path('M238 126L206 121',1,inside)}
    {node(99+130*Math.cos(Math.log(2)),204-130*Math.sin(Math.log(2)))}{label(301,130,'t = (ln 2) s',inside)}{label(255,237,'Plan · 0 to 1.1 s',gray)}
  </>),
  10:drawing("Two open rims and one port",
    "The upright wall has an opening on the side as well as the top and bottom rims. Both rim readings are counterclockwise from above. The port reading is counterclockwise facing inward from outside.", 271, <>
    {orbit(133,51,88,23)}{path('M45 51V192A88 23 0 0 0 221 192V51',1.7)}{path('M45 192A88 23 0 0 1 221 192',1.15,gray,'none','5 4')}
    {circle(133,134,20,paper,inside,2)}{path('M227 51H254 M158 134H254 M227 192H254',1.25,gray)}
    {label(264,56,'Top +18',ink,'start')}{label(264,139,'Port +4',inside,'start')}{label(264,197,'Bottom +5',ink,'start')}
    {label(208,244,'Readings in their stated views',gray)}
  </>),
  13:drawing("Nominal bore in longitudinal section",
    "Opposite walls run 80.0 mm along the bore. The radius from the axis to one wall is 20.0 mm. The view gives the original dimensions only.", 226, <>
    {hatch(57,26,256,13)}{hatch(57,167,256,13)}{axis(27,103,399,103)}{span(57,313,208,180,'80.0 mm')}
    {height(355,39,103,312,'20.0 mm')}{label(160,134,'Axis',gray)}{path('M150 119L141 103',1.1,gray)}
  </>),
  15:drawing("Two projections of the same motion",
    "The path has a curved projection in the xy plane and a straight projection in the xz plane. Both are shown from t = 0 to t = 1 without the applied field or the work.", 219, <>
    {[52,242].map((x,i)=><g key={x}>{arrow(x,165,x+126,165,gray,true,1.2)}{arrow(x,165,x,13,gray,true,1.2)}
    {path(curve(t=>[x+68*t,165-68*(i?2*t:t*t)]),2.3,inside)}{node(x,165)}{node(x+68,i?29:97)}
    {label(x-16,26,i?'z':'y',gray)}{label(x+139,171,'x',gray)}{label(x+22,190,'t = 0')}{label(x+108,i?34:95,'t = 1')}</g>)}
    {label(202,208,'m',gray)}
  </>),
  18:drawing("Semicircular plate on the right",
    "Two concentric semicircles lie on the right of the y axis with common center at the origin. The shaded region remains after removing the smaller semicircle of radius 1 m from the larger one of radius 2 m.", 247, <>
    {path('M135 26A96 96 0 0 1 135 218V170A48 48 0 0 0 135 74Z',1.8,inside,wash)}
    {arrow(135,236,135,10,gray,true,1.2)}{arrow(61,122,368,122,gray,true,1.2)}
    {path('M135 122L202.882 54.118 M135 122L168.941 155.941',1.2,ink)}
    {label(118,26,'y',gray)}{label(382,127,'x',gray)}{label(116,144,'O')}{label(267,46,'R = 2 m')}{label(306,177,'R = 1 m')}
    {path('M202.882 54.118L226 43 M168.941 155.941L263 172',1,gray)}
  </>),
  19:drawing("One coated face",
    "The sheet follows the given curved base and extends vertically from z = 0 to z = 2 m. Straight ruling lines join points at the same x along the two edges. The drawing is oblique.", 261, <>
    {path(curve(t=>[56+222*t+8*(2/3)*(3*t)**1.5,226-35*(2/3)*(3*t)**1.5])+'V14.756'+curve(t=>[56+222*(1-t)+8*(2/3)*(3*(1-t))**1.5,136-35*(2/3)*(3*(1-t))**1.5]).replace(/^M/,'L')+'Z',1.85,inside,wash)}
    {[.25,.5,.75].map(t=><g key={t}>{path('M'+(56+222*t+8*(2/3)*(3*t)**1.5)+' '+(136-35*(2/3)*(3*t)**1.5)+'v90',1.1,gray)}</g>)}
    {label(159,249,'z = 0')}{label(167,69,'z = 2 m')}{label(57,100,'x = 0')}{label(356,30,'x = 3')}{path('M166 78L166 95 M166 228L166 186',1,gray)}
  </>),
  20:drawing("A section through the cap",
    "The central vertical section shows the curved surface above z = 0. The curved boundary is included and the dashed base is excluded from the specified flux.", 228, <>
    {path('M74 176Q210 -112 346 176',2.6,inside)}{path('M74 176H346',1.5,gray,'none','6 5')}{axis(210,21,210,190)}
    {label(190,26,'z',gray)}{label(210,210,'Base excluded · z = 0',gray)}{label(323,52,'Paraboloid',inside)}{path('M276 58L264 55',1.2,inside)}
  </>),
} satisfies Record<number,Drawing>
