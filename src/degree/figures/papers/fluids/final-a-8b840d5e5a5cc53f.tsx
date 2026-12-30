import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, hatch, type Drawing} from '../../Ink'

export default {
  1:drawing("Gravity film on a slope",
    "The wall slopes downward at 30° to the right. Positive y points normally from the wall toward the free surface. The 1.2 mm film thickness is exaggerated.", 243, <>
    <g transform="translate(57 84) rotate(30)">
    {hatch(0,0,274,12)}{rect(0,-42,274,42,paper,green)}
    {arrow(26,-2,26,-80,gray,true)}{arrow(120,-21,223,-21,green)}
    {path('M274 0H294V-42H274',1,gray)}</g>
    {label(141,32,'+y')}{label(250,110,'Free surface',green)}
    {path('M57 84H180M111 84A54 54 0 0 1 103.77 111',1,gray)}
    {label(144,114,'30°')}{label(363,222,'1.2 mm')}
    {label(110,206,'Film enlarged',gray)}
  </>),
  3:drawing("Profile measured at the plate",
    "For the given profile the streamwise speed at the wall is zero. It rises to U at 9.0 mm and equals U farther out. The arrows and horizontal coordinates share one velocity scale.", 220, <>
    {hatch(36,185,342,10)}{path('M87 185V18',1.4)}
    {path(Array.from({length:91},(_,j)=>{const f=j/90;return (j?'L':'M')+(87+182*(2*f-f*f))+' '+(185-132*f)}).join('')+'V16',1.9,green)}
    {[.15,.35,.55,.75,1,1.2].map(t=><g key={t}>{arrow(87,185-132*t,87+182*(t>1?1:2*t-t*t),185-132*t,green,true,1.4)}</g>)}
    {path('M269 53H337V185',1,gray,'none','4 3')}{label(337,125,'9.0 mm')}{label(295,30,'U',green)}{label(67,29,'y')}
  </>),
  6:drawing("Pumps between common headers",
    "A common inlet carrying Q splits into two branches. Each branch has one identical pump and carries flow q toward the common discharge header. No connecting losses are assigned.", 176, <>
    {path('M24 87H114V42H187 M233 42H306V87H396 M114 87V132H187 M233 132H306V87',2)}
    {[42,132].map(y=><g key={y}>{circle(210,y,23)}{path('M196 '+(y-16)+'l31 16l-31 16Z',1.6,ink,wash)}
    {arrow(131,y,168,y,green)}{label(149,y-13,'q',green)}</g>)}
    {circle(114,87,3,ink)}{circle(306,87,3,ink)}
    {arrow(29,87,90,87,green)}{label(61,71,'Q',green)}{arrow(331,87,391,87,green)}
  </>),
  7:drawing("Impulse lines to a differential cell",
    "The two taps share an elevation. Oil of density 860 kg/m³ fills the high-side line. Water at 1000 kg/m³ fills the low-side line. Both cell ports lie 2.0 m below the taps.", 227, <>
    {path('M120 48V170H159 M309 48V170H270',7)}
    {path('M120 48V170H159',4,inside)}{path('M309 48V170H270',4,green)}
    {axis(41,48,365,48)}{circle(120,48,5)}{circle(309,48,5)}
    {label(120,31,'High tap')}{label(309,31,'Low tap')}
    {label(135,93,'Oil',inside,'start')}{label(135,115,'860 kg/m³',inside,'start',15)}
    {label(321,93,'Water',green,'start')}{label(315,115,'1000 kg/m³',green,'start',15)}
    {path('M63 48V170H113',1,gray)}{label(62,115,'2.0 m')}
    {rect(159,146,111,48,wash,ink,5)}{label(214,176,'+5.00 kPa')}
  </>),
  8:drawing("Section downstream of the throat",
    "The horizontal nozzle narrows and then widens. The indicated station lies in the widening portion with local Mach number above one. The arrow denotes flow direction only. The profile is schematic.", 177, <>
    {path('M29 26C107 26 125 68 177 68S304 26 390 26 M29 142C107 142 125 100 177 100S304 142 390 142',2.6)}
    {axis(20,84,400,84)}{arrow(42,84,108,84,green)}
    {path('M302 39V129',1.6,red,'none','6 4')}{label(316,24,'M > 1',red)}
    {label(98,163,'Flow · NTS',gray)}
  </>),
  10:drawing("Header meter and branch limits",
    "A single meter reads 0.91 L/s before the split. The upper and lower branches require more than 0.40 L/s and 0.45 L/s respectively. Branch flows are unknown.", 169, <>
    {path('M17 90H63M103 90H157V51H382 M157 90V130H382',2.3)}
    {circle(83,90,20)}{label(83,95,'Q')}{circle(157,90,3.2,ink)}
    {arrow(328,51,385,51,green)}{arrow(328,130,385,130,green)}
    {label(87,128,'0.91 L/s')}{label(259,35,'Above 0.40 L/s',red)}{label(259,114,'Above 0.45 L/s',red)}
  </>),
  13:drawing("Two inlets and one outlet",
    "One inlet carries 0.42 kg/s. The other has density 1.20 kg/m³, area 0.025 m² and normal speed 8 m/s. The outlet has area 0.040 m² and normal speed 15 m/s. The layout is schematic.", 195, <>
    {path('M106 45H161V26H262V88H330M330 112H262V166H161V151H106 M106 127H161V69H106',2)}
    {arrow(102,57,193,57,green)}{arrow(102,139,193,139,green)}{arrow(232,100,362,100,green)}
    {label(65,37,'0.42 kg/s')}{label(66,100,'1.20 kg/m³')}{label(56,144,'8 m/s')}{label(69,171,'0.025 m²')}
    {label(333,74,'15 m/s')}{label(332,138,'0.040 m²')}{label(217,187,'NTS',gray)}
  </>),
  16:drawing("Wetted strip in plan",
    "Air travels right across a 0.50 m wide plate. The selected face begins 0.10 m from the leading edge and ends at the 0.40 m station. The shaded rectangle marks only the requested strip.", 239, <>
    {rect(132,29,159,150,paper)}{rect(162,29,90,150,wash,red)}
    {[59,105,151].map(y=><g key={y}>{arrow(29,y,109,y,green)}</g>)}
    {label(69,89,'10 m/s',green)}{label(207,111,'Strip',red)}
    {path('M291 29H355V179H291 M132 179V195 M162 179V195 M252 179V195',1,gray)}
    {label(355,109,'0.50 m')}{label(112,211,'x = 0')}{label(169,211,'0.10')}{label(252,211,'0.40')}{label(315,211,'m',gray)}
  </>),
  19:drawing("Two absolute pressure references",
    "The converging nozzle discharges into a chamber held at 165 kPa absolute. Ambient air at 98 kPa absolute surrounds the reservoir gauge. The internal reservoir pressure remains unknown.", 203, <>
    {path('M149 89V65H21V177H149V153L257 128H281 M281 114H257L149 89',1.6,ink)}
    {path('M281 114V66H396V177H281V128',1.6)}
    {circle(88,44,15)}{path('M88 59V65 M88 44L96 38',1.5)}
    {label(40,43,'Gauge',gray)}{label(220,40,'Air 98 kPa abs.')}
    {label(84,129,'Reservoir')}{label(338,108,'Chamber')}{label(339,138,'165 kPa')}{label(339,159,'absolute',gray)}
    {arrow(155,121,248,121,green)}{label(214,181,'NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
