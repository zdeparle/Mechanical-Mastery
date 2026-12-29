import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, hatch, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("A water jet meeting a flat plate",
    "A horizontal free jet arrives from the left at 12 m/s with a mass flow of 3 kg/s. It meets a stationary plate normally and leaves symmetrically along the two sides of the centerline.", 214, <>
    {hatch(303,19,12,176)}
    {rect(287,14,16,186,paper,ink)}
    {path('M35 88H202Q268 88 268 26V14H287V200H268V188Q268 126 202 126H35Z',0,wash,wash)}
    {path('M35 88H202Q268 88 268 26V14 M35 126H202Q268 126 268 188V200',1.6,green)}
    {axis(29,107,290,107)}
    {arrow(58,107,217,107,motion)}
    {arrow(277,65,277,17,motion)}{arrow(277,149,277,197,motion)}
    {label(123,72,'12 m/s',motion)}{label(123,151,'3 kg/s')}
    {label(359,103,'Fixed')}{label(359,126,'plate')}
  </>),
  'example-2': drawing("Ports of a horizontal elbow",
    "Plan view. The inlet points right along +x at 2 m/s and 30 kPa gauge. The outlet points up along +y at 2 m/s and 20 kPa gauge. The ports have the same 0.010 m² area.", 248, <>
    {path('M23 135H164A49 49 0 0 0 213 86V25H273V86A109 109 0 0 1 164 195H23Z',0,wash,wash)}
    {path('M23 135H164A49 49 0 0 0 213 86V25M273 25V86A109 109 0 0 1 164 195H23',2.2)}
    {path('M70 127V203 M205 63H281',1.6,red,'none','6 4')}
    {arrow(31,165,124,165,motion)}{arrow(243,109,243,16,motion)}
    {label(66,114,'30 kPa',red)}{label(298,70,'20 kPa',red,'start')}
    {label(110,222,'2 m/s',motion)}{label(296,34,'2 m/s',motion,'start')}
    {arrow(65,74,118,74,gray,true,1.4)}{arrow(65,74,65,20,gray,true,1.4)}
    {label(145,79,'+x',gray)}{label(42,30,'+y',gray)}
    {label(314,190,'Gauge ports')}{label(314,213,'0.010 m²')}
  </>),
  'example-3': drawing("Outlet swirl seen along the shaft",
    "The circular outlet is 0.12 m from the shaft center. A marked point on the right has a tangential component of 8 m/s upward. Rotor speed is 100 rad/s in the same counterclockwise sense. Inlet swirl is zero.", 232, <>
    {circle(170,117,92,wash)}{circle(170,117,81,paper,gray,1)}
    {axis(56,117,279,117)}{axis(170,13,170,218)}
    {hub(170,117,19)}
    {path('M213 84A54 54 0 0 0 118 102',1.6,motion,'none','6 4')}
    {arrow(118,102,116,118,motion)}
    {arrow(262,117,262,26,red)}
    {circle(262,117,3.5,red,red)}
    {label(281,41,'8 m/s',red,'start')}
    {label(281,67,'Swirl',red,'start')}
    {label(151,149,'100 rad/s',motion)}
    {arrow(170,117,249.67,163,gray,true,1.3)}{label(310,189,'0.12 m')}
    {path('M246 161L263 183H271',1.1,gray)}
  </>),
  'problem-2': drawing("A vane turning a free jet",
    "A stationary curved vane turns the 2 kg/s stream from +x toward +y. Both speeds are 5 m/s. The free surface faces away from the supporting vane.", 201, <>
    {path('M22 145H161A113 113 0 0 0 274 32V20H286V32A125 125 0 0 1 161 157H22Z',1.8,ink,wash)}
    {path('M22 111H161A79 79 0 0 0 240 32V20 M22 145H161A113 113 0 0 0 274 32V20',1.5,green)}
    {arrow(33,128,145,128,motion)}{arrow(257,54,257,12,motion)}
    {label(90,95,'5 m/s  +x',motion)}{label(301,35,'5 m/s  +y',motion,'start')}
    {label(95,184,'2 kg/s')}
    {path('M242 127L262 149H302',1,gray)}{label(314,155,'Vane',ink,'start')}
  </>),
  'assignment': drawing("A reducing bend and its only restraint",
    "Top view. Water enters rightward at 3 m/s through 0.012 m² at 70 kPa gauge and leaves upward through 0.006 m² at 48 kPa gauge. A single bracket holds the bend in plane.", 252, <>
    {path('M23 136H161Q216 136 216 86V18H261.25V86Q261.25 200 161 200H23Z',0,wash,wash)}
    {path('M23 136H161Q216 136 216 86V18 M261.25 18V86Q261.25 200 161 200H23',2)}
    {path('M69 128V208M205 55H272',1.6,red,'none','5 4')}
    {arrow(29,168,142,168,motion)}{arrow(238.6,105,238.6,14,motion)}
    {label(68,115,'70 kPa',red)}{label(285,61,'48 kPa',red,'start')}
    {label(68,233,'0.012 m²')}{label(285,33,'0.006 m²',ink,'start')}
    {label(55,80,'3 m/s  +x',motion,'start')}{label(187,40,'+y',motion)}
    {hatch(288,105,15,107)}
    {path('M240 162L260 132H288V187H260Z',1.7,ink,wash)}
    {circle(272,144,4)}{circle(272,176,4)}
    {label(317,148,'Bracket',ink,'start')}
    {label(322,232,'Gauge · NTS',gray)}
  </>),
} satisfies Figures
