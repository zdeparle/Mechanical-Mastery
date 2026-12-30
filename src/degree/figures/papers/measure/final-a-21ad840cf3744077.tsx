import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, type Drawing} from '../../Ink'

const ohm=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.85)}</g>
const cap=(x:number,y:number,a=90)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-15 0H-4 M4 0H15 M-4 -16V16M4 -16V16',2)}</g>
const dot=(x:number,y:number)=>circle(x,y,3.2,ink,ink,1)
const earth=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-13 9H13 M-8 14H8 M-3 19H3',1.8)}</g>
const volt=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{circle(0,0,19,paper,ink,1.8)}{path('M-13 0H-4 M-8.5 -4.5V4.5'+(a%180?' M8.5 -4.5V4.5':' M4 0H13'),1.7,red)}</g>

export default {
  1:drawing("Quarter bridge and midpoint polarity",
    "The upper left element is R multiplied by the quantity one plus twice strain. The other three are R. Excitation is 5.000 V from ground to the top rail. The unloaded right node is positive relative to the left by 2.000 mV.", 269, <>
    {path('M121 40H306 M210 23V40 M121 40V52 M306 40V52 M121 108V155 M306 108V155 M121 211V227H306V211')}
    {ohm(121,80,90)}{ohm(306,80,90)}{ohm(121,183,90)}{ohm(306,183,90)}
    {label(164,86,'R(1 + 2ε)',inside,'start')}{label(339,86,'R')}{label(91,189,'R')}{label(339,189,'R')}
    {path('M121 131H148 M279 131H306')}{dot(121,131)}{dot(306,131)}
    {circle(148,131,3)}{circle(279,131,3)}
    {label(148,118,'−',red)}{label(279,118,'+',red)}{label(213,147,'+2.000 mV',red)}
    {earth(210,227)}{dot(210,227)}{dot(210,40)}{label(242,23,'5.000 V',ink,'start')}
  </>),
  3:drawing("Meter and timed collection",
    "The steady meter reads 78.0 L/min. Liquid enters a vessel on a scale. The mass increases by 24.96 kg in 20.00 s. The schematic level is illustrative.", 219, <>
    {path('M18 67H280V94M18 51H296V94',1.8)}
    {rect(64,40,110,38,paper,ink,4)}{label(119,64,'78.0 L/min')}
    {path('M228 94V164H346V94 M227 164H347',2)}
    {path('M231 138H343V162H231Z',1,green,wash)}{arrow(288,97,288,135,green,true)}
    {rect(212,165,150,35,wash,ink,3)}{label(287,188,'+24.96 kg')}
    {label(112,141,'Gate 20.00 s',gray)}
  </>),
  4:drawing("Counting at the motor shaft",
    "The encoder at the motor produces 360 cycles per revolution. A five-to-one reduction precedes the screw with 8.0 mm travel per screw revolution. Net advance is not marked.", 188, <>
    {rect(19,64,84,49,paper)}{path('M103 85H179V93H103Z M233 83H392V95H233Z',1.5,ink,wash)}
    {rect(177,56,62,66,wash,ink,3)}{rect(131,66,13,46,paper,inside)}
    {path('M138 66V45',1,inside)}{label(135,31,'360 cycles/rev',inside)}
    {label(61,94,'Motor')}{label(208,95,'5:1')}
    {rect(308,69,27,40,paper)}{path('M293 69H349V59H293Z',1.5,ink,wash)}
    {Array.from({length:11},(_,i)=><g key={i}>{i!==5&&i!==6&&path('M'+(249+12*i)+' 95l7 -12',1,gray)}</g>)}
    {label(321,38,'Carriage')}{label(315,135,'8.0 mm/rev')}{label(141,158,'Encoder',inside)}
  </>),
  6:drawing("Three operators on each part",
    "Each of the six parts appears once in each operator column. A pair of marks denotes the two independent repetitions within that cell. No measurements are encoded by marker position.", 237, <>
    {label(219,23,'Operators')}{label(53,49,'Part')}
    {[1,2,3].map((i,j)=><g key={i}>{label(133+j*88,52,['1','2','3'][j])}</g>)}
    {Array.from({length:6},(_,i)=><g key={i}>{label(53,81+24*i,['1','2','3','4','5','6'][i])}{[0,1,2].map(j=><g key={j}>{rect(89+88*j,63+i*24,88,24,paper,gray)}{circle(124+88*j,75+24*i,3,inside,inside)}{circle(142+88*j,75+24*i,3,inside,inside)}</g>)}</g>)}
    {label(215,228,'Two readings per cell',inside)}
  </>),
  11:drawing("Imposed ramp from equilibrium",
    "The response starts from equilibrium. The ramp starts at 4.0 K/s. A vertical guide marks the 0.30 s readout. The indication is unknown.", 189, <>
    {path('M91 19V144H381',1.3)}{path('M19 122H91L340 27',2,red)}
    {path('M295 44V145',1,gray,'none','4 4')}
    {label(46,108,'T₀',red)}{label(174,63,'4.0 K/s',red)}
    {label(91,171,'0')}{label(295,171,'0.30 s')}{label(385,171,'t')}
  </>),
  12:drawing("Two signed strain channels",
    "The shaft axis points right. The +45° grid reads +600 μV at positive sensitivity. The −45° grid reads −240 μV at negative sensitivity. The grid symbols are separated for clarity.", 211, <>
    {axis(22,94,397,94)}
    {[111,304].map((x,i)=><g key={x} transform={'translate('+x+' 94) rotate('+(i?45:-45)+')'}>{rect(-41,-14,82,28,wash)}{path('M-33 -8H33V-3H-33V3H33V8H-33',1.4,inside)}</g>)}
    {label(111,28,'+45°')}{label(304,28,'−45°')}
    {label(112,166,'+600 μV',inside)}{label(305,166,'−240 μV',inside)}
    {label(112,193,'+2 μV per με')}{label(305,193,'−4 μV per με')}
    {arrow(163,94,254,94,ink,true)}{label(208,78,'Axis')}
  </>),
  13:drawing("Cable capacitance at the input",
    "An ideal source drives a 4.0 kΩ series resistance. A 16 kΩ input and unknown capacitance share both output nodes. The reported pole is 2.00 kHz relative to loaded DC response.", 204, <>
    {path('M64 76V43H118 M174 43H342V80 M342 110V149H64V114 M235 43V67 M235 123V149')}
    {volt(64,95,90)}{ohm(146,43)}{ohm(235,95,90)}{cap(342,95)}
    {dot(235,43)}{dot(235,149)}
    {label(146,26,'4.0 kΩ')}{label(177,101,'16 kΩ')}{label(383,101,'C ?')}
    {label(211,185,'Measured pole 2.00 kHz',gray)}
  </>),
  14:drawing("Voltage between two junctions",
    "The indicated voltage of +3.750 mV is the hot-junction contribution minus the reference-junction contribution. The reference is at 20.0 °C. The hot temperature is unknown.", 166, <>
    {rect(21,48,99,81,wash,ink,3)}{rect(277,48,124,81,paper,ink,3)}
    {label(70,77,'Hot',red)}{label(70,107,'T ?')}
    {label(339,77,'Reference',green)}{label(339,107,'20.0 °C')}
    {path('M120 89H148 M249 89H277')} {circle(148,89,3,ink)}{circle(249,89,3,ink)}
    {label(148,70,'+',red)}{label(249,70,'−',red)}{label(200,37,'+3.750 mV')}
    {label(203,150,'Voltage convention',gray)}
  </>),
  16:drawing("Horizontal differential element",
    "Two pressure taps on a common horizontal element span a change in diameter from 40 to 24 mm. The measured difference is 18 kPa. Axial lengths are illustrative.", 203, <>
    {path('M19 74H79M89 74H132L243 94H312 M322 94H395 M19 174H132L243 154H395',2)}
    {path('M79 74V40H152M89 74V50H152 M312 94V50H247 M322 94V40H247',1.4)}
    {rect(152,24,95,42,paper,ink,4)}{label(199,51,'18 kPa')}
    {axis(19,124,395,124)}
    {label(89,116,'Ø40 mm')}{label(313,116,'Ø24 mm')}
    {arrow(152,145,219,145,green,true)}
  </>),
  20:drawing("Measured pump powers",
    "A shaft supplies 2.40 kW to the pump and the hydraulic output is 1.80 kW. Relative standard uncertainties are 1.6 percent for input and 1.2 percent for output. No power ratio is marked.", 166, <>
    {circle(209,80,42,wash)}{label(209,86,'Pump')}
    {arrow(24,80,166,80,ink,true)}{arrow(251,80,393,80,green,true)}
    {label(94,29,'Shaft')}{label(94,54,'2.40 kW')}{label(94,109,'1.6%',inside)}
    {label(322,29,'Hydraulic',green)}{label(322,54,'1.80 kW',green)}{label(322,109,'1.2%',inside)}
    {label(209,151,'Relative standard uncertainty',inside)}
  </>),
} satisfies Record<number,Drawing>
