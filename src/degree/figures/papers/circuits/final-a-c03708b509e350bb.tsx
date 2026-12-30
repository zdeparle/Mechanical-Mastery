import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

const ohm=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.85)}</g>
const cap=(x:number,y:number,a=90)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-15 0H-4 M4 0H15 M-4 -16V16M4 -16V16',2)}</g>
const dot=(x:number,y:number)=>circle(x,y,3.2,ink,ink,1)
const earth=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-13 9H13 M-8 14H8 M-3 19H3',1.8)}</g>
const volt=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{circle(0,0,19,paper,ink,1.8)}{path('M-13 0H-4 M-8.5 -4.5V4.5'+(a%180?' M8.5 -4.5V4.5':' M4 0H13'),1.7,red)}</g>
const current=(x:number,y:number,down=false)=><g transform={'translate('+x+' '+y+')'}>{circle(0,0,19,paper,ink,1.8)}{arrow(0,down?-11:11,0,down?11:-11,red,false,1.9)}</g>
const diode=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M-13 -13L12 0L-13 13Z',1.8,ink,wash)}{path('M12 -13V13 M-19 0H-13 M12 0H19',2)}</g>
const amp=(x:number,y:number,minusOnTop=true)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -43L78 0L0 43Z',1.7,ink,wash)}{path('M8 -19H19M8 19H19'+(minusOnTop?' M13.5 13.5V24.5':' M13.5 -24.5V-13.5'),1.7)}</g>

export default {
  3:drawing("One node and two recorders",
    "A sinusoidal voltage source feeds a 3.0 kΩ resistor. Its output connects to two identical recorder inputs. Each dashed enclosure contains 6.0 kΩ and 0.20 μF in parallel to ground.", 233, <>
    {path('M31 103V44H62 M118 44H380 M380 194H31V141')}
    {circle(31,122,19)}{path('M18 122Q25 106 31 122T44 122',1.8,red)}
    {ohm(90,44)}{label(90,27,'3.0 kΩ')}{label(234,27,'Common node',red)}
    {[127,268].map((x,j)=><g key={x}>
    {path('M'+x+' 78h136v89h-136Z',1,gray,'none','5 3')}
    {label(x+67,68,'Input '+(j+1),gray)}
    {path('M'+(x+22)+' 44V94 M'+(x+22)+' 150V194 M'+(x+112)+' 44V107 M'+(x+112)+' 137V194')}
    {dot(x+22,44)}{dot(x+22,194)}{dot(x+112,44)}{dot(x+112,194)}
    {ohm(x+22,122,90)}{cap(x+112,122)}
    {label(x+68,100,'6.0 kΩ',ink,'middle',15)}{label(x+68,153,'0.20 μF',ink,'middle',15)}</g>)}
    {earth(239,194)}
  </>),
  4:drawing("Monitor and shunt",
    "A source injects 12 mA into the node shared by the 250 Ω measurement shunt and the 2.0 kΩ monitor. Both branches have a common grounded return.", 190, <>
    {path('M45 77V44H299V68 M299 124V149H45V115 M164 44V68 M164 124V149')}
    {current(45,96)}{label(69,102,'12 mA',red,'start')}
    {dot(164,44)}{ohm(164,96,90)}{label(185,102,'250 Ω',ink,'start')}{label(164,28,'Shunt')}
    {ohm(299,96,90)}{label(319,102,'2.0 kΩ',ink,'start')}{label(299,28,'Monitor')}{dot(164,149)}{earth(164,149)}
  </>),
  5:drawing("Diode at the divider tap",
    "Two 1 kΩ resistors form a divider from +5 V to ground. The diode anode is at d and the cathode bar is toward the +2.0 V reference.", 231, <>
    {path('M113 27V36 M113 92V121 M113 177V193 M113 106H211 M249 106H350')}
    {circle(113,27,4)}{label(94,32,'+5 V',ink,'end')}{earth(113,193)}
    {ohm(113,64,90)}{ohm(113,149,90)}{label(89,69,'1 kΩ',ink,'end')}{label(89,155,'1 kΩ',ink,'end')}
    {dot(113,106)}{label(134,94,'d',red)}
    {diode(230,106)}{circle(350,106,4)}{label(350,88,'+2.0 V',red)}
    {label(189,142,'Anode',gray)}{label(272,142,'Cathode',gray)}
  </>),
  6:drawing("Sensor and feedback network",
    "The 1.35 V open-circuit source feeds the minus input through 2.0 kΩ followed by 8.0 kΩ. The plus input is fixed at 1.20 V. A 40 kΩ resistor feeds back from the output.", 224, <>
    {path('M33 111H57 M113 111H134 M190 111H248 M218 111V39H261 M317 39H357V130 M326 130H393 M155 149H248')}
    {ohm(85,111)}{ohm(162,111)}{ohm(289,39)}
    {circle(33,111,4)}{label(44,87,'1.35 V')}{label(84,136,'2.0 kΩ')}{label(162,94,'8.0 kΩ')}{label(289,23,'40 kΩ')}
    {path('M11 57H122V158H11Z',1,gray,'none','4 4')}{label(64,180,'Sensor',gray)}
    {dot(218,111)}{dot(357,130)}{amp(248,130)}{circle(155,149,4)}{label(181,174,'1.20 V')}
    {circle(393,130,4)}{label(368,157,'Out',red)}
  </>),
  7:drawing("Current reference from a to b",
    "The 4 V source has its positive pole at a, which connects to +12 V through 2 kΩ. From b one branch returns to ground via 6 kΩ and one reaches +3 V via 3 kΩ. The current arrow defines the reference only.", 190, <>
    {path('M32 56H68 M124 56H192 M230 56H289 M345 56H384 M261 56V78 M261 134V154')}
    {circle(32,56,4)}{circle(384,56,4)}{label(34,37,'+12 V')}{label(384,37,'+3 V')}
    {ohm(96,56)}{ohm(317,56)}{ohm(261,106,90)}{label(96,37,'2 kΩ')}{label(317,37,'3 kΩ')}{label(281,111,'6 kΩ',ink,'start')}
    {dot(157,56)}{dot(261,56)}{label(157,39,'a',red)}{label(261,39,'b',red)}
    {volt(211,56)}{label(211,25,'4 V',red)}{earth(261,154)}
    {arrow(143,96,225,96,green,true)}{label(155,122,'Reference',green)}
  </>),
  8:drawing("Bridge with four active arms",
    "A fixed excitation and ground span two parallel series legs. The differential reader senses the two midpoints. The four arms are labeled separately without assigning resistance values.", 246, <>
    {path('M102 57V35H318V57 M102 113V136 M318 113V136 M102 192V215H318V192')}
    {dot(210,35)}{dot(210,215)}{earth(210,215)}{label(210,22,'Excitation',red)}
    {[102,318].map((x,i)=><g key={x}>{ohm(x,85,90)}{ohm(x,164,90)}
    {dot(x,124)}{label(x-26,91,i?'R₃':'R₁')}{label(x-26,170,i?'R₄':'R₂')}</g>)}
    {path('M102 124H159 M261 124H318')}{rect(159,106,102,36,wash,ink,4)}{label(210,130,'Reader')}
  </>),
  12:drawing("Two initial capacitor voltages",
    "The 4.0 μF and 6.0 μF capacitors share a grounded return. Their upper terminals start at +8.0 and −2.0 V. A resistor joins them for the transient.", 188, <>
    {path('M92 84V42H182 M238 42H328V84 M92 114V151H328V114')}
    {ohm(210,42)}{label(210,24,'R')}{cap(92,99)}{cap(328,99)}
    {dot(92,42)}{dot(328,42)}{dot(210,151)}{earth(210,151)}
    {label(92,26,'+8.0 V',red)}{label(328,26,'−2.0 V',red)}
    {label(123,104,'4.0 μF',ink,'start')}{label(296,104,'6.0 μF',ink,'end')}
  </>),
  14:drawing("Two switch intervals",
    "The moving contact at the capacitor connects first to +10 V through 2.0 kΩ for 2.0 ms. Its second position connects only to ground through 1.0 kΩ for 1.0 ms.", 223, <>
    {path('M35 48H93 M149 48H199 M35 140H93 M149 140H199 M267 94H336V123 M336 153V183')}
    {circle(35,48,4)}{earth(35,140)}{earth(336,183)}{label(35,32,'+10 V')}
    {ohm(121,48)}{ohm(121,140)}
    {label(121,29,'2.0 kΩ')}{label(121,122,'1.0 kΩ')}{label(168,77,'2.0 ms',red)}{label(200,169,'1.0 ms',gray)}
    {cap(336,138)}{label(337,81,'1.0 μF')}
    {path('M267 94L199 48',2,red)}{path('M267 94L199 140',1.8,gray,'none','5 4')}
    {circle(199,48,4)}{circle(199,140,4)}{circle(267,94,4)}{dot(336,94)}
    {label(95,202,'First',red)}{label(225,202,'Second',gray)}
    {path('M29 196H64',2,red)}{path('M139 196H187',2,gray,'none','5 4')}
  </>),
  15:drawing("Two buffered sections",
    "Each section uses a series R and shunt C. A unity buffer senses the first node and drives the second resistor. The output terminal after the second resistor is open.", 174, <>
    {path('M20 55H45 M101 55H161 M259 55H282 M338 55H398 M130 55V87 M130 117V137 M365 55V87 M365 117V137')}
    {circle(20,55,4)}{circle(398,55,4)}{ohm(73,55)}{ohm(310,55)}
    {dot(130,55)}{dot(365,55)}{cap(130,102)}{cap(365,102)}{earth(130,137)}{earth(365,137)}
    {label(73,36,'R')}{label(310,36,'R')}{label(100,108,'C')}{label(335,108,'C')}
    {rect(161,32,98,46,wash,ink,3)}{label(210,60,'Buffer ×1')}{label(22,87,'In')}{label(393,87,'Out')}
  </>),
  17:drawing("Current over one period",
    "The switch current rises from 1.0 to 3.0 A during the first 40% of the period and is zero for the remaining interval. The axis shows fractions of one cycle.", 192, <>
    {path('M58 18V144H393',1.3)}
    {path('M58 30H188V144 M58 106H83',1,gray,'none','4 3')}
    {path('M58 106L188 30M188 144H383',2.6,red)}
    {label(32,35,'3.0')}{label(32,111,'1.0')}{label(34,148,'0')}{label(83,20,'A')}
    {label(58,172,'0')}{label(188,172,'40%')}{label(378,172,'100%')}
  </>),
} satisfies Record<number,Drawing>
