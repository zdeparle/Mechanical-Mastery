import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, axis, arrow, type Drawing} from '../../Ink'

export default {
  1:drawing("Gauge and lower tap",
    "A gauge with a vacuum reading of 22.0 kPa is vented to an ambient 98.0 kPa absolute. A tap in the stationary liquid lies 1.80 m below its connection.", 202, <>
    {rect(213,25,28,160,wash)}{path('M147 49H213M241 155H293',2)}
    {circle(124,49,23)}{path('M124 49L112 36 M101 49H63',1.6)}
    {label(60,31,'Vent',gray)}{label(113,95,'22.0 kPa vacuum')}{label(114,121,'98.0 kPa abs. air',gray)}
    {circle(293,155,4.2,paper,red,2)}{label(294,182,'Tap',red)}
    {path('M241 49H357V155H302',1,gray)}{label(355,108,'1.80 m')}
  </>),
  4:drawing("Pressure path and paddle input",
    "A pressure–volume trace follows the specified increasing curve from 10 to 18 L. The separate sketch shows 0.65 kJ of paddle work entering the gas and 0.20 kJ of heat leaving it. The piston position is schematic.", 219, <>
    {path('M49 25V170H207',1.3)}
    {path(Array.from({length:81},(_,j)=>{const z=j/10;return (j?'L':'M')+(69+15*z)+' '+(170-.36*(180+3*z*z))}).join(''),2.3,green)}
    {path('M49 105.2H69V170 M189 36.08V170',1,gray,'none','3 4')}
    {label(26,110,'180')}{label(69,189,'10')}{label(189,189,'18')}{label(96,25,'p (kPa)')}{label(129,209,'V (L)')}
    {path('M254 81H391V150H254Z',1.8)}{rect(254,80,137,9,wash)}
    {path('M304 111V135 M289 111L319 123L289 135 M304 123H235',1.6)}
    {arrow(235,123,284,123,red)}{label(274,177,'0.65 kJ',red)}
    {arrow(353,113,353,47,green,true)}{label(353,32,'0.20 kJ',green)}
  </>),
  6:drawing("Crossings of the chamber wall",
    "A flow of 0.80 kg/s enters at left and 0.50 kg/s leaves at right. The chamber delivers 20 kW of shaft power and loses 9 kW as heat. The inlet is specified by u, p and v, the outlet by h.", 210, <>
    {rect(139,64,142,94,wash,ink,12)}{arrow(34,111,159,111,green)}{arrow(263,111,386,111,green)}
    {label(74,94,'0.80 kg/s',green)}{label(343,94,'0.50 kg/s',green)}
    {label(72,136,'u, p, v')}{label(343,136,'h')}
    {arrow(177,86,177,24,red,true)}{label(159,34,'Heat 9 kW',red,'end')}
    {path('M237 135V187',8)}{arrow(237,144,237,194,red)}{label(260,190,'Shaft 20 kW',red,'start')}
  </>),
  7:drawing("Gas through a diffuser",
    "Gas enters at 250 m/s and leaves at 70 m/s. The widening device rejects 4.0 kW of heat. Arrows denote directions in a schematic horizontal section.", 180, <>
    {path('M109 88L304 46M109 124L304 166',2.6)}
    {axis(20,106,400,106)}{arrow(33,106,147,106,green)}{arrow(266,106,377,106,green)}
    {label(69,72,'250 m/s',green)}{label(354,86,'70 m/s',green)}
    {arrow(212,79,212,19,red,true)}{label(227,31,'4.0 kW',red,'start')}{label(40,160,'NTS',gray)}
  </>),
  9:drawing("One-phase property rectangle",
    "Enthalpies in kJ/kg appear at the four combinations of 220 and 260 °C with 0.70 and 0.90 MPa. A vertical guide at 0.80 MPa has no inferred temperature marked.", 219, <>
    {path('M99 29V173H399',1.4)}
    {path('M156 55H335V144H156Z',1.2,gray,'none','4 4')}
    {path('M245.5 37V173',1.7,red,'none','4 4')}
    {[156,335].map((x,i)=><g key={x}>
    {circle(x,55,4,ink)}{circle(x,144,4,ink)}
    {label(x,42,i?'2951':'2975')}{label(x,131,i?'2855':'2875')}{label(x,195,i?'0.90':'0.70')}</g>)}
    {label(245.5,195,'0.80',red)}{label(52,60,'260 °C')}{label(52,149,'220 °C')}
    {label(54,24,'kJ/kg',gray)}{label(388,195,'MPa',gray)}
  </>),
  12:drawing("Splitter with a shaft",
    "One inlet supplies 2.4 kg/s at 520 kJ/kg. Two streams leave at 390 and 480 kJ/kg. The rotor supplies a 150 kW shaft output. Arrows are schematic.", 192, <>
    {path('M139 51H255L284 34V134L255 117H139Z',1.7,ink,wash)}
    {circle(208,84,21,paper)}{path('M191 73L225 95 M191 95L225 73',1.8)}
    {arrow(30,84,154,84,green)}{arrow(264,58,392,58,green)}{arrow(264,111,392,111,green)}
    {label(78,66,'2.4 kg/s',green)}{label(78,106,'520 kJ/kg')}
    {label(343,43,'390 kJ/kg')}{label(343,133,'480 kJ/kg')}
    {arrow(208,105,208,166,red,true)}{label(224,171,'150 kW',red,'start')}
  </>),
} satisfies Record<number,Drawing>
