import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, span, hatch, support, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const turn=(x:number,y:number,cw=true,color=red)=><g transform={`translate(`+x+` `+y+`) scale(`+(cw?1:-1)+` 1)`}>{path('M-16 0A16 16 0 1 1 0 16',1.8,color)}{path('M0 16L9 12V20Z',1.45,color,color)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const bar=(d:string)=><g>{path(d,9)}{path(d,5,wash)}</g>
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>

export default {
  2:drawing("Two rising rope spans",
    "A light rope wraps under the moving pulley. The left span rises 60° above horizontal, the right 30°. A vertical guide passes through the center in projection. The 600 N load is vertical through the same center.", 248, <>
    {path('M184 26V204 M198 26V204',1.3,gray)}
    {rect(180,113,22,49,paper,gray,3)}
    {circle(191,139,24,wash)}
    {path('M97.215 24.56L170.215 151A24 24 0 0 0 203 159.785L368.41 64.285',2.5)}
    {path('M60 151H170 M203 159.785H359',1,gray,'none','5 4')}
    {path('M128.215 151A42 42 0 0 1 149.215 114.627 M258.426 127.785A64 64 0 0 1 267 159.785',1.2,inside)}
    {label(111,123,'60°',inside)}{label(296,144,'30°',inside)}
    {arrow(191,139,191,227)}{label(236,224,'600 N',red)}{node(191,139)}
    {label(237,42,'Guide',gray)}
  </>),
  3:drawing("Forces on the platform",
    "Downward forces of 7 and 5 kN act at x = 1 and 5 m. An upward force of 4 kN acts at x = 4 m. A free 6 kN·m couple acts counterclockwise.", 219, <>
    {beam(39,385,119)}
    {arrow(108,36,108,105)}{arrow(384,56,384,105)}{arrow(315,174,315,120)}
    {label(108,23,'7 kN',red)}{label(384,42,'5 kN',red)}{label(354,167,'4 kN',red)}
    {turn(226,66,false)}{label(226,38,'6 kN·m',red)}
    {[0,1,4,5].map(x=><g key={x}>{path('M'+(39+69*x)+' 181v8',1,gray)}{label(39+69*x,207,String(x))}</g>)}
    {label(210,202,'x in m',gray)}
  </>),
  4:drawing("Pin and inclined support",
    "The body has a pin at A and a smooth inclined support at B. The dashed line through A and B is perpendicular to the support. A nonzero couple is applied. Its sense here is illustrative.", 237, <>
    {path('M63 47H249L322 183L72 123Z',1.6,ink,wash)}
    {path('M65 76L322 183',1.4,inside,'none','5 4')}
    {support(65,76)}
    <g transform="translate(322 183) rotate(-67.38)">{hatch(-46,0,92,15)}{path('M-13 0V-13H0',1.2,inside)}</g>
    {label(44,73,'A')}{label(293,204,'B')}
    {turn(173,78)}{label(208,84,'M',red)}
  </>),
  5:drawing("Two views of the spindle",
    "The same shaft runs along x in both views. The y load is −320 N at 0.150 m. The z load is −80 N at 0.450 m. Both views show the collar at x = 0 and the second journal at 0.600 m.", 263, <>
    {[53,157].map(y=><g key={y}>{rect(69,y-7,318,14,wash)}{rect(80,y-16,20,32,paper)}{rect(103,y-13,5,26,wash)}{rect(356,y-16,20,32,paper)}{axis(61,y,399,y)}</g>)}
    {arrow(159,53,159,107)}{label(200,101,'320 N',red)}
    {arrow(297,157,297,211)}{label(338,196,'80 N',red)}
    {arrow(32,78,32,34,gray,true,1.5)}{label(32,22,'y')}{arrow(32,183,32,139,gray,true,1.5)}{label(32,126,'z')}
    {path('M90 221V231 M159 221V231 M297 221V231 M366 221V231 M69 226H385',1,gray)}
    {label(90,249,'0')}{label(159,249,'0.150')}{label(297,249,'0.450')}{label(369,249,'0.600 m')}{label(225,231,'x',gray)}
  </>),
  6:drawing("Sheet with one movable opening",
    "The sheet is 160 mm by 80 mm. A circular opening of radius 20 mm lies on the horizontal midline at unknown x coordinate a. Its horizontal position here is illustrative.", 245, <>
    {rect(68,54,300,150,wash)}{circle(226,129,37.5)}
    {axis(53,129,383,129)}{axis(226,40,226,218)}
    {circle(226,129,3,ink)}{span(68,226,37,52,'a')}{span(68,368,232,205,'160 mm')}{height(39,54,204,66,'80 mm')}
    {path('M252.5 102.5L276 79H286',1,gray)}{label(322,84,'R20 mm')}
    {label(99,190,'O')}{label(321,183,'a unknown',gray)}
  </>),
  7:drawing("Three bars at one joint",
    "Bars L and R extend horizontally. The third bar D rises four units for three units rightward. The applied load at the joint has components +6 and −8 kN. No support is present.", 254, <>
    {bar('M39 134H361 M191 134L269 30')}
    {label(69,118,'L')}{label(341,118,'R')}{label(241,45,'D')}
    {path('M254 97H302V33',1.2,gray)}
    {label(278,118,'3',gray)}{label(319,71,'4',gray)}
    {arrow(191,134,251,214)}{node(191,134)}
    {label(284,238,'(+6, −8) kN',red)}
    {cartAxes(55,215)}
  </>),
  8:drawing("Tether plan and elevation",
    "In plan the anchor lies 6 m east and 2 m south of the fitting, while the guide points east and north in the ratio 4 to 3. The separate elevation in the tether plane marks a 3 m rise.", 286, <>
    {path('M46 105H226V165',1,gray,'none','5 4')}
    {path('M46 105L226 165',2.3)}{arrow(46,105,150,27,inside,true)}
    {node(46,105)}{node(226,165)}
    {label(37,130,'F')}{label(235,187,'A')}{label(211,30,'4 E, 3 N',inside)}
    {label(169,95,'6 m')}{height(267,105,165,227,'2 m')}
    {label(88,191,'Plan')}{label(84,215,'North up',gray)}
    {path('M184 249H373.737V159',1.1,gray,'none','3 4')}
    {path('M184 249L373.737 159',2)}{node(184,249)}{node(373.737,159)}
    {label(395,206,'3 m')}{label(168,252,'F')}{label(390,147,'A')}
    {label(300,269,'Elevation',gray)}
  </>),
  9:drawing("Mast with a stay",
    "A 4.00 m mast rises from a pin. The stay meets the ground 3.00 m to the left. A 300 N rightward force acts 2.50 m above the foot. A 150 N downward load acts 0.400 m right of the mast at an illustrative bracket height.", 312, <>
    {bar('M230 232V32 M230 65H250')}{path('M80 232L230 32',2.2)}
    {support(230,232)}{support(80,232)}{node(230,32)}
    {arrow(250,19,250,61)}{label(305,30,'150 N',red)}
    {arrow(236,107,362,107)}{label(301,95,'300 N',red)}
    {height(42,32,232,74,'4.00 m')}{height(375,107,232,349,'2.50 m')}
    {span(80,230,294,266,'3.00 m')}
    {path('M230 66V74H250V66 M250 74H277',1.1,gray)}
    {label(320,69,'0.400 m')}
  </>),
  11:drawing("Opposing loads on a panel",
    "The first 2 m carry 4 kN/m downward. The next 3 m carry an upward load that rises from zero to 4 kN/m. The same vertical scale is used on both sides of the panel.", 225, <>
    {beam(45,375,108)}
    {path('M45 32H177V94 M177 109L375 171V109',1.6,red)}
    {[45,78,111,144,177].map(x=><g key={x}>{arrow(x,32,x,94)}</g>)}
    {[210,243,276,309,342,375].map(x=><g key={x}>{arrow(x,109+(x-177)*62/198,x,109)}</g>)}
    {label(107,21,'4 kN/m',red)}{label(289,166,'4 kN/m',red)}
    {span(45,177,211,121,'2 m')}{span(177,375,211,178,'3 m')}
  </>),
  12:drawing("Three cut directions",
    "The retained side is to the right of a dashed cut. Two bars are horizontal. The third runs 4 m left and 3 m down from a retained joint to a removed one. External forces have no assigned application coordinates in this sketch.", 218, <>
    {bar('M61 42H311 M61 171H311 M89 171L261 42')}
    {node(89,171)}{node(261,42)}
    {path('M199 13V202',1.55,red,'none','12 5 2 5')}
    {path('M89 160V42H251',1,gray,'none','3 5')}
    {label(147,28,'4 m')}{label(65,108,'3 m')}{label(333,111,'Retained')}{label(224,202,'Cut',red)}
  </>),
} satisfies Record<number,Drawing>
