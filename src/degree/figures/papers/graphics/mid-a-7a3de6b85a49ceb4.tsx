import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>

export default {
  2:drawing("Aligned view stations",
    "Two dotted projectors mark the same x stations in the top and front views. Each pair of stations is 12 mm apart. The specified top trace is 20 mm and the front trace is 13 mm. Neither trace is constructed.", 167, <>
    {path('M166 14V125 M334 14V125',1.3,gray,'none','5 4')}
    {axis(142,71,379,71)}
    {label(18,39,'Top  xy',ink,'start')}{label(18,106,'Front  xz',ink,'start')}
    {label(250,39,'20 mm')}{label(250,106,'13 mm')}
    {span(166,334,151,119,'12 mm')}{label(390,77,'x',gray)}
  </>),
  3:drawing("Bore in plan",
    "A section plane parallel to the bore axis cuts a 16 mm chord. Its trace is 6 mm from the center. The circular outline is schematic and the diameter is unlabeled.", 269, <>
    {circle(184,123,96,wash)}{axis(69,123,301,123)}{axis(184,12,184,230)}
    {path('M51 180.6H313',2,red,'none','14 5 3 5')}
    {circle(107.2,180.6,3.5,red,red)}{circle(260.8,180.6,3.5,red,red)}
    {height(348,123,180.6,305,'6.00 mm')}
    {span(107.2,260.8,252,185,'16.0 mm')}
    {label(347,44,'Plan',gray)}{label(347,66,'NTS',gray)}
  </>),
  4:drawing("Cassette between stops",
    "Two separate liners of nominal width t flank the 116.40 mm block. The stops are nominally 120.00 mm apart. Liner widths and the free gap are exaggerated.", 214, <>
    {hatch(18,60,18,105)}{hatch(384,60,18,105)}
    {rect(36,76,36,73,paper)}{rect(72,76,249,73,wash)}{rect(321,76,36,73,paper)}
    {label(54,118,'t',inside)}{label(339,118,'t',inside)}
    {label(196,109,'116.40 ±0.06')}{label(196,131,'Block',gray)}
    {span(36,384,39,60,'120.00 ±0.10 mm')}
    {label(210,193,'Each liner t ±0.04 mm · NTS',gray)}
  </>),
  5:drawing("Seat and side contacts",
    "A schematic plan shows three noncollinear bottom pads, two side contacts at one shared x station and the end stop at y = 0. The side elevation separates the two contacts in height.", 242, <>
    {rect(53,47,154,128,paper)}{label(130,27,'Plan')}
    {[ [83,76],[176,84],[122,143] ].map(([x,y])=><g key={x}>{circle(x,y,10,wash,gray)}{circle(x,y,3,ink)}</g>)}
    {path('M54 176l-21 -9v18Z M147 175l-8 18h16Z',1.7,inside,wash)}
    {label(106,112,'3 pads',gray)}
    {label(83,200,'y = 0')}{label(171,221,'Side pair',inside)}
    {rect(243,47,154,128,paper)}{label(320,27,'Elevation')}
    {axis(337,39,337,189)}
    {circle(337,78,8,paper,inside,2)}{circle(337,139,8,paper,inside,2)}
    {label(318,211,'Same x',inside)}
    {arrow(22,144,22,93,gray,true,1.25)}{label(22,79,'y',gray)}
    {arrow(259,160,259,114,gray,true,1.25)}{label(259,99,'z',gray)}
    {arrow(259,160,303,160,gray,true,1.25)}{label(314,166,'x',gray)}
  </>),
  7:drawing("Profile samples",
    "Unconnected heights of 2, 22 and 26 μm occur at stations 0, 20 and 60 mm. The vertical scale is magnified. No reference line has been subtracted.", 216, <>
    {[0,10,20,30].map(y=><g key={y}>{path(`M65 `+ (170-y*5)+`H365`,1,gray,'none','3 5')}{label(52,175-y*5,String(y),gray,'end',15)}</g>)}
    {path('M71 16V170H376',1.5)}
    {[[0,2],[20,22],[60,26]].map(([x,y])=><g key={x}>{circle(71+x*4.8,170-y*5,4,red,red)}{label(87+x*4.8,174-y*5,String(y),red,'start')}{label(71+x*4.8,193,String(x))}</g>)}
    {label(110,30,'μm',gray)}{label(254,206,'x in mm',gray)}
  </>),
  8:drawing("Instrument tray",
    "A downward strap load lies at −40 mm. The rail pushes up at zero. A 12 N tray load acts at +30 mm and a 36 N instrument load at +100 mm. Arrow lengths do not specify magnitudes.", 247, <>
    {rect(26,99,365,16,wash)}
    {path('M139 115l-14 18h28Z',1.5,ink,paper)}
    {arrow(47,45,47,98)}{label(47,30,'Strap',red)}
    {arrow(208,56,208,98)}{label(208,42,'12 N',red)}
    {arrow(369,32,369,98)}{label(369,20,'36 N',red)}
    {arrow(139,170,139,115,green,true)}{label(94,159,'Rail',green)}
    {path('M27 186H393 M47 180V192 M139 180V192 M208 180V192 M369 180V192',1.1,gray)}
    {label(47,211,'−40')}{label(139,211,'0')}{label(208,211,'+30')}{label(369,211,'+100')}
    {label(227,236,'x in mm · loads NTS',gray)}
  </>),
  9:drawing("Two registered projections",
    "The upper view shows a circle. In the aligned front view two hidden vertical lines from the top meet a hidden horizontal line above the base. A common centerline registers the views.", 268, <>
    {rect(122,14,228,106,paper)}{rect(122,156,228,97,paper)}
    {axis(236,6,236,262)}{axis(185,67,287,67)}
    {circle(236,67,32,'none',ink,2)}
    {path('M204 156V222H268V156',1.65,ink,'none','7 5')}
    {label(61,73,'Top')}{label(61,209,'Front')}
  </>),
  10:drawing("Countersink in section",
    "An 18.0 mm circular mouth narrows through a 90° included cone to a straight 8.00 mm through bore. The plate is 9.00 mm thick. The axis runs vertically through both openings.", 233, <>
    {path('M39 55H111L166 110V154H39Z M381 55H309L254 110V154H381Z',1.9,ink,wash)}
    {axis(210,43,210,193)}
    {path('M166 110L210 154L254 110',1,gray,'none','4 3')}
    {path('M181 125A41 41 0 0 1 239 125',1.3,red)}
    {label(210,100,'90°',red)}
    {span(111,309,39,55,'Ø18.0 mm')}{span(166,254,213,159,'Ø8.00 mm')}
    {height(80,55,154,40,'9.00 mm')}
  </>),
  11:drawing("Present edge dimensions",
    "Both hole centers are on the same horizontal line. The existing dimensions of 20.00 ±0.15 and 70.00 ±0.15 mm start at the same left edge. The hole diameters are illustrative.", 208, <>
    {rect(36,100,348,88,wash)}
    {circle(120,144,23)}{circle(330,144,23)}
    {axis(55,144,366,144)}{axis(120,79,120,178)}{axis(330,43,330,178)}
    {span(36,330,36,99,'70.00 ±0.15 mm')}
    {path('M36 41V106 M36 76H129 M43 73l-7 3 7 3 M113 73l7 3 -7 3',1.1,gray)}{label(132,69,'20.00 ±0.15 mm',ink,'start')}
  </>),
  12:drawing("Two measured pad locations",
    "The first pad is at x = 0 and y = +0.010 mm. The second is at x = 60 mm and y = −0.020 mm. The stop station is x = 180 mm. Vertical offsets are enlarged.", 210, <>
    {axis(23,84,394,84)}
    {path('M48 84V60 M150 84V132 M354 31V142',1.3,gray,'none','4 4')}
    {circle(48,60,5,inside,inside)}{circle(150,132,5,inside,inside)}
    {label(64,45,'+0.010 mm')}{label(208,137,'−0.020 mm')}
    {label(48,106,'0')}{label(150,72,'60 mm')}{label(354,163,'180 mm')}
    {label(354,22,'Stop')}{label(210,195,'y enlarged',gray)}
  </>),
} satisfies Record<number,Drawing>
