import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const node=(x:number,y:number)=><g>{circle(x,y,4,ink)}</g>
const generated=(x:number,y:number,w:number,h:number,n:number,m:number)=><g>{Array.from({length:n*m},(_,i)=><g key={i}>{circle(x+w*(.5+i%n)/n,y+h*(.5+Math.floor(i/n))/m,2,red,red)}</g>)}</g>
const fin=(x:number,y:number,w:number)=><g>{hatch(x-14,y-32,14,64)}{rect(x,y-8,w,16,wash)}{hatch(x+w,y-8,8,16,4)}</g>

export default {
  1:drawing("Center cut through the slab",
    "Identical exterior regions flank this slab. The dashed line is the central plane for the proposed cut. Heat generation and initial conditions are symmetric about that plane.", 161, <>
    {rect(119,41,182,95,wash)}{axis(210,26,210,148)}
    {label(210,22,'Central plane',gray)}
    {label(65,94,'Cooling',green)}{label(355,94,'Cooling',green)}
    {label(210,94,'Slab')}
  </>),
  2:drawing("Insulation around a line",
    "A transverse annulus extends from 10 mm radius to 35 mm radius. Its inner surface is at 90 °C and its outer surface at 30 °C. The 2.0 m line length runs into the page.", 227, <>
    {circle(202,100,84,wash,green,2)}{circle(202,100,24,paper,red,2)}
    {node(202,100)}
    {path('M202 100H226L260 78H311 M202 100L142.603 159.397H97',1,gray)}
    {label(321,82,'10 mm',ink,'start')}{label(86,165,'35 mm',ink,'end')}
    {path('M197 77L151 42H86',1,red)}{label(77,47,'90 °C',red,'end')}
    {path('M279 133L303 157H331',1,green)}{label(337,163,'30 °C',green,'start')}
    {label(206,213,'Length 2.0 m',gray)}
  </>),
  3:drawing("Heated slab between fixed faces",
    "Volumetric heating is uniform throughout this slab. The left boundary at x = 0 is at 30 °C and the right boundary at x = 20 mm is at 50 °C.", 185, <>
    {rect(107,41,206,96,paper)}{generated(107,41,206,96,8,4)}
    {label(209,27,'2.0 MW/m³',red)}{label(64,95,'30 °C')}{label(356,95,'50 °C')}
    {label(107,165,'x = 0')}{arrow(147,160,245,160,ink,true)}{label(318,165,'x = 20 mm')}
  </>),
  4:drawing("Two fins with insulated ends",
    "The second fin is twice the original length at the same cross section. Its surrounding convection coefficient is h divided by four. Hatching at each right tip denotes insulation.", 217, <>
    {fin(75,69,126)}{fin(75,169,252)}
    {label(141,44,'L')}{label(201,144,'2L')}
    {label(242,75,'h',green)}{label(372,175,'h / 4',green)}
    {label(315,28,'Insulated tips',gray)}{path('M290 37L210 63 M324 37L331 155',1,gray)}
  </>),
  7:drawing("Stream over one plate face",
    "The top view shows flow at 4.0 m/s along the 0.50 m dimension. The transverse width is 0.25 m. Only this face is exposed to the stream.", 211, <>
    {rect(107,42,210,105,wash)}
    {[61,96,131].map(y=><g key={y}>{arrow(19,y,96,y,green,true)}</g>)}
    {label(65,37,'4.0 m/s',green)}
    {path('M323 42H364V147H323',1,gray)}{label(364,99,'0.25 m')}
    {span(107,317,188,151,'0.50 m')}{label(211,100,'Exposed face')}
  </>),
  8:drawing("Adding insulation around a cable",
    "A fixed inner radius encloses the cable. The gray annulus is the original insulation. The outer dashed circle denotes a larger candidate outside radius. Thickness change is exaggerated.", 221, <>

    {path('M161 23A89 89 0 0 1 161 201A89 89 0 0 1 161 23',1.6,inside,'none','6 4')}
    {circle(161,112,68,wash)}{circle(161,112,33,paper,red)}
    {path('M161 112L112.92 63.92',1.1,gray)}{node(161,112)}{label(124,98,'r')}
    {path('M239 69L262 46H278',1,inside)}{label(285,51,'New radius',inside,'start')}
    {path('M217 102H278',1,gray)}{label(284,107,'Insulation',ink,'start')}
    {path('M182 137L240 161H278',1,red)}{label(286,166,'Inner face',red,'start')}
  </>),
  12:drawing("Left-face heat rejection",
    "The wall generates 1.2 MW/m³ through a thickness of 10 mm. At the left face the wall rejects 4.0 kW/m² toward decreasing x. No right-face heat flow is supplied.", 224, <>
    {rect(154,54,173,93,paper)}{generated(154,54,173,93,7,4)}
    {arrow(154,100,23,100)}{label(87,83,'4.0 kW/m²',red)}
    {span(154,327,36,49,'10 mm')}{label(241,173,'1.2 MW/m³',red)}
    {arrow(164,201,308,201,ink,true)}{label(336,206,'+x')}
  </>),
} satisfies Record<number,Drawing>
