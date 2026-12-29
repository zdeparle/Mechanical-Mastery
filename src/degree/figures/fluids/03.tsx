import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, axis, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("A submerged gate seen edge-on",
    "Water lies to the left of a 1.5 m vertical gate. Its 1.0 m width is into the page. The hinge is at the free surface, the horizontal latch is at the foot and both air regions are at atmospheric pressure.", 253, <>
    {rect(102,53,144,150,wash,wash)}
    {hatch(99,203,156,14)}
    {path('M101 53H249',1.75,green)}{path('M126 43l7 10l7 -10Z M124 57h18m-13 4h8',1.3,green)}
    {rect(241,53,14,150,paper,ink)}
    {path('M238 41L248 53L258 41Z',1.6,ink,paper)}
    {hatch(222,26,54,14)}
    {circle(248,53,6,paper,red,2)}
    {label(287,58,'Hinge',red,'start')}
    {rect(255,196,69,8,paper,red)}
    {hatch(324,184,12,32)}
    {label(298,180,'Latch',red)}
    {label(176,127,'Water')}{label(325,128,'Air')}
    {label(178,44,'Air')}{path('M101 53H76M101 203H76M81 53V203',1,gray)}
    {path('M81 53l-3 9h6ZM81 203l-3 -9h6Z',1,gray,gray)}
    {label(72,133,'1.5 m',ink,'end',15)}
    {label(212,238,'Width into page 1.0 m')}
  </>),
  'example-2': drawing("A block clear of the tank floor",
    "A cable hangs vertically from an overhead support. A 20 kg block of volume 0.006 m³ sits entirely below the water surface, clear of both walls and the floor. Water density is 1000 kg/m³.", 217, <>
    {rect(65,69,291,119,wash,wash)}
    {path('M65 43V188H356V43',2.2)}
    {path('M65 69H356',1.75,green)}{path('M88 59l7 10l7 -10Z M86 73h18m-13 4h8',1.3,green)}
    {hatch(177,13,66,12)}{path('M210 25V98',2)}
    {circle(210,98,4,paper,red)}
    {rect(143,100,134,59,paper,ink,3)}
    {label(210,124,'20 kg')}{label(210,146,'0.006 m³')}
    {label(237,50,'Cable',red,'start')}
    {label(210,209,'Water   1000 kg/m³')}
  </>),
  'example-3': drawing("Transverse section of a box float",
    "The box has a 1.2 m beam and a 2.0 m length into the page. The waterline is 0.30 m above the flat keel K. The mass center G is 0.42 m above K on the centerline. No metacenter is marked.", 247, <>
    {rect(105,69,210,120,wash,ink)}
    {path('M105 136.5H315',1,green,'none','6 4')}
    {path('M16 136.5H105',1.75,green)}{path('M45 126.5l7 10l7 -10Z M43 140.5h18m-13 4h8',1.3,green)}{path('M315 136.5H403',1.75,green)}{path('M366 126.5l7 10l7 -10Z M364 140.5h18m-13 4h8',1.3,green)}
    {axis(210,54,210,210)}
    {circle(210,115.5,4.5,red,red)}
    {label(227,116,'G',red,'start')}
    {circle(210,189,3.5,ink,ink)}{label(225,209,'K',ink,'start')}
    {span(105,315,44,65,'1.2 m')}
    {path('M105 115.5H82M105 189H82M87 115.5V189',1,gray)}
    {path('M87 115.5l-3 9h6ZM87 189l-3 -9h6Z',1,gray,gray)}
    {label(78,157.25,'0.42 m',ink,'end',15)}
    {path('M105 115.5H204M105 189H210',1,gray,'none','4 4')}
    {path('M315 136.5H340M315 189H340M335 136.5V189',1,gray)}
    {path('M335 136.5l-3 9h6ZM335 189l-3 -9h6Z',1,gray,gray)}
    {label(344,167.75,'0.30 m',ink,'start',15)}
    {label(210,237,'Length into page 2.0 m')}
  </>),
} satisfies Figures
