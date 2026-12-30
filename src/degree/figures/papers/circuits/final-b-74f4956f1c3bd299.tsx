import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const ohm=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.85)}</g>
const dot=(x:number,y:number)=>circle(x,y,3.2,ink,ink,1)
const earth=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-13 9H13 M-8 14H8 M-3 19H3',1.8)}</g>
const volt=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{circle(0,0,19,paper,ink,1.8)}{path('M-13 0H-4 M-8.5 -4.5V4.5'+(a%180?' M8.5 -4.5V4.5':' M4 0H13'),1.7,red)}</g>
const diode=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M-13 -13L12 0L-13 13Z',1.8,ink,wash)}{path('M12 -13V13 M-19 0H-13 M12 0H19',2)}</g>
const mesh=(x:number,y:number,title:string)=><g transform={'translate('+x+' '+y+')'}>{path('M13 24A27 27 0 1 1 26 -7',1.7,motion,'none','5 3')}{arrow(26,-7,27,7,motion)}{label(0,6,title,motion)}</g>
const amp=(x:number,y:number,minusOnTop=true)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -43L78 0L0 43Z',1.7,ink,wash)}{path('M8 -19H19M8 19H19'+(minusOnTop?' M13.5 13.5V24.5':' M13.5 -24.5V-13.5'),1.7)}</g>

export default {
  5:drawing("Finite gain with divider feedback",
    "The noninverting terminal is held at +30.0 mV. A two-resistor divider across the output feeds 2.00% back to the inverting terminal. The low-frequency open-loop gain is 4000.", 219, <>
    {amp(142,100)}
    {path('M51 119H142 M142 81H103V29H353V62 M220 100H242V40H277V51 M277 107V129 M277 185V194')}
    {path('M277 119H353V62')}
    {ohm(277,79,90)}{ohm(277,157,90)}{earth(277,194)}{dot(277,119)}
    {circle(51,119,4)}{label(66,143,'+30.0 mV')}{label(167,164,'A = 4000')}
    {label(191,22,'2.00%',red)}{dot(277,40)}{path('M277 40H321')}{circle(321,40,4)}{label(310,65,'Out',gray)}
  </>),
  7:drawing("One changing bridge arm",
    "The top rail is 4.00 V above the bottom. R(1 + x) is in the upper left, and the other three arms each equal R. The meter reads right midpoint minus left midpoint.", 247, <>
    {path('M117 57V35H312V57 M117 113V136 M312 113V136 M117 192V215H312V192')}
    {dot(214,35)}{dot(214,215)}{label(214,23,'+4.00 V',red)}{label(214,237,'0 V',gray)}
    {[117,312].map(x=><g key={x}>{ohm(x,85,90)}{ohm(x,164,90)}
    {dot(x,124)}{label(x-27,170,'R')}</g>)}
    {label(93,91,'R(1 + x)',red,'end')}{label(285,91,'R')}
    {path('M117 124H174 M255 124H312')}{circle(174,124,4)}{circle(255,124,4)}
    {label(174,111,'−',red)}{label(255,111,'+',red)}
    {label(214,130,'8 mV')}
  </>),
  8:drawing("Adjustable source in mesh 2",
    "Both mesh references are clockwise. The left source has a positive terminal above. V₂ is defined with the positive pole below. The two meshes share only the 3 Ω resistor.", 194, <>
    {path('M54 83V39H105 M161 39H259 M315 39H366V83 M366 121V164H54V121 M210 39V74 M210 130V164')}
    {dot(210,39)}{dot(210,164)}{ohm(133,39)}{ohm(287,39)}{ohm(210,102,90)}
    {label(133,24,'5 Ω')}{label(287,24,'9 Ω')}{label(234,69,'3 Ω')}
    {volt(54,102,90)}{volt(366,102,-90)}{label(86,144,'14 V',red)}{label(334,144,'V₂',red)}
    {mesh(133,102,'I₁')}{mesh(287,102,'I₂')}
  </>),
  11:drawing("Bridge signal and converter reference",
    "The bridge output passes through gain 300. A fixed +12.0 mV offset is added after that gain. The excitation also connects directly to the converter reference input.", 188, <>
    {path('M63 101V51H356V101',1.8,green)}
    {label(210,35,'Excitation',green)}
    {rect(18,101,90,44,wash,ink,3)}{label(63,129,'Bridge')}
    {rect(143,101,76,44,wash,ink,3)}{label(181,129,'×300')}
    {circle(270,123,16)}{label(270,129,'+')}
    {rect(319,101,75,44,wash,ink,3)}{label(357,129,'ADC')}
    {arrow(108,123,141,123)}{arrow(219,123,252,123)}{arrow(286,123,317,123)}
    {arrow(270,77,270,105)}{label(259,74,'+12.0 mV',red)}
    {label(380,83,'Ref',green)}
  </>),
  12:drawing("Winding voltage in two intervals",
    "Applied voltage is −8 V for the first 2.0 ms and +3 V for the next 4.0 ms. The voltage reference stays fixed throughout both intervals.", 215, <>
    {path('M62 18V171M62 72H399',1.2)}
    {path('M62 42H162V171 M362 42V176',1,gray,'none','3 4')}
    {path('M62 152H162 M162 42H362',2.6,red)}
    {label(37,48,'+3')}{label(37,158,'−8')}{label(43,76,'0')}{label(86,25,'V')}
    {span(62,162,194,166,'2.0 ms')}{span(162,362,194,166,'4.0 ms')}
  </>),
  17:drawing("Reference diode at the load node",
    "A 470 Ω resistor runs from the 6.0 V source to the tap. A 1.0 kΩ return goes to ground. The diode has its anode at the tap and its cathode toward +2.0 V.", 195, <>
    {path('M31 53H78 M134 53H233 M271 53H365 M183 53V80 M183 136V155')}
    {ohm(106,53)}{ohm(183,108,90)}{diode(252,53)}
    {circle(31,53,4)}{circle(365,53,4)}{dot(183,53)}
    {label(34,35,'6.0 V')}{label(106,35,'470 Ω')}{label(365,35,'+2.0 V')}
    {label(158,113,'1.0 kΩ',ink,'end')}{earth(183,155)}
    {label(223,96,'Anode',gray)}{label(295,96,'Cathode',gray)}
  </>),
  18:drawing("Reader across the midpoints",
    "A bridge uses two 300 Ω arms on the left and two 600 Ω arms on the right at nominal balance. The 4.05 kΩ input spans the two midpoints. The bottom rail is grounded.", 248, <>
    {path('M99 57V35H321V57 M99 113V136 M321 113V136 M99 192V215H321V192 M99 124H182 M238 124H321')}
    {dot(210,35)}{dot(210,215)}{label(210,23,'Excitation',red)}{earth(210,215)}
    {[99,321].map((x,i)=><g key={x}>{ohm(x,85,90)}{ohm(x,164,90)}
    {dot(x,124)}{label(i?369:51,91,i?'600 Ω':'300 Ω')}{label(i?369:51,170,i?'600 Ω':'300 Ω')}</g>)}
    {ohm(210,124)}{label(210,104,'4.05 kΩ',red)}{label(210,159,'Reader')}
  </>),
} satisfies Record<number,Drawing>
