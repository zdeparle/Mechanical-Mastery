import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const layers=(x:number,y:number,a:number,b:number,c:number)=><g>{rect(x,y,a,c,wash)}{rect(x+a,y,b,c,paper)}{path('M'+(x+a)+' '+y+'v'+c,2.15,inside)}</g>

export default {
  3:drawing("Rectangular grain in the array",
    "One idealized grain is 12.0 μm wide, 24.0 μm tall and 8.00 μm deep. The receding dimension is foreshortened in the oblique view. The drawing does not assign any face shares.", 278, <>
    {rect(123,54,90,180,wash)}
    {path('M123 54L161 27H251L213 54Z M213 54L251 27V207L213 234Z',1.6,ink,paper)}
    {path('M123 234L161 207H251 M161 207V27',1.3,gray,'none','5 5')}
    {span(123,213,260,238,'12.0 μm')}{height(67,54,234,118,'24.0 μm')}
    {path('M225.67 45H288',1.3,gray)}{label(339,51,'8.00 μm')}
  </>),
  6:drawing("Phases before and after the reaction",
    "Initially 60% of the mass is primary alpha and 40% is liquid. Only the liquid transforms. Product labels underneath show the two compositions, with no implied ratio between them.", 205, <>
    {layers(35,40,210,140,73)}
    {label(141,70,'60% primary α')}{label(140,96,'15% B')}{label(315,70,'40% liquid')}{label(315,96,'55% B')}
    {label(214,24,'Initial mass split')}
    {arrow(314,114,314,152,inside,true)}{label(287,179,'α 15% B + β 75% B',inside)}{label(119,140,'Primary α',gray)}
  </>),
  8:drawing("Available link sections",
    "The three solid sections have diameters of 10, 12 and 14 mm. All candidates are circular and have the same 0.55 m axial length.", 202, <>
    {[[73,10],[202,12],[339,14]].map(([x,d])=><g key={x}>{circle(x,110,4.3*d,wash)}{span(x-4.3*d,x+4.3*d,110,110,String(d)+' mm')}</g>)}
    {label(210,27,'Common length 0.55 m')}
  </>),
  11:drawing("Batch addition and phase target",
    "A 3.00 kg batch with 24% B receives pure B. The two final phase compositions are 18% B and 68% B by mass. The target mass fraction of the richer phase is 60%.", 196, <>
    {rect(26,18,175,55,wash,ink,4)}{rect(247,18,145,55,paper,ink,4)}
    {label(113,51,'3.00 kg · 24% B')}{label(319,51,'Pure B')}
    {path('M113 73V91H319V73',1.5,inside)}{arrow(216,91,216,116,inside,true)}
    {layers(45,117,132,198,59)}{label(110,151,'18% B')}{label(273,142,'68% B')}{label(273,165,'60% of mass',inside)}
  </>),
  12:drawing("Steel constituent masses",
    "Pearlite represents 64% of the specimen mass. The other 36% is proeutectoid ferrite. The bracket points only to the constituent containing two phases. The phase split inside it is unknown.", 196, <>
    {layers(35,34,224,126,71)}{label(147,64,'64% pearlite')}{label(147,89,'0.76 wt% C')}{label(322,64,'36%')}{label(322,89,'Ferrite')}
    {path('M35 112V130H259V112 M147 130V144',1.4,inside)}
    {label(147,166,'Cementite + ferrite',inside)}
  </>),
} satisfies Record<number,Drawing>
