import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

const ohm=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.85)}</g>
const cap=(x:number,y:number,a=90)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-15 0H-4 M4 0H15 M-4 -16V16M4 -16V16',2)}</g>
const winding=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0',1.85)}</g>
const dot=(x:number,y:number)=>circle(x,y,3.2,ink,ink,1)
const earth=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-13 9H13 M-8 14H8 M-3 19H3',1.8)}</g>
const volt=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{circle(0,0,19,paper,ink,1.8)}{path('M-13 0H-4 M-8.5 -4.5V4.5'+(a%180?' M8.5 -4.5V4.5':' M4 0H13'),1.7,red)}</g>
const current=(x:number,y:number,down=false)=><g transform={'translate('+x+' '+y+')'}>{circle(0,0,19,paper,ink,1.8)}{arrow(0,down?-11:11,0,down?11:-11,red,false,1.9)}</g>
const mesh=(x:number,y:number,title:string)=><g transform={'translate('+x+' '+y+')'}>{path('M13 24A27 27 0 1 1 26 -7',1.7,motion,'none','5 3')}{arrow(26,-7,27,7,motion)}{label(0,6,title,motion)}</g>

export default {
  1:drawing("Device references over the test",
    "The fixed voltage reference marks a positive with respect to b. Current is referenced from a to b. Its trace runs from −0.40 A at zero time to +0.20 A at 30 ms.", 197, <>
    {path('M70 36V61M70 116V148')}{rect(48,61,44,55,wash,ink,3)}
    {dot(70,36)}{dot(70,148)}{label(52,40,'a')}{label(52,153,'b')}
    {label(35,70,'+',red)}{label(35,116,'−',red)}
    {arrow(114,54,114,122,green,true)}{label(129,92,'i',green)}
    {path('M220 26V164M220 75H399',1.2)}
    {path('M220 151H380V37H220',1,gray,'none','3 4')}{path('M220 151L380 37',2.3,green)}
    {label(180,43,'+0.20',green)}{label(181,157,'−0.40',green)}{label(202,81,'0')}
    {label(241,20,'i (A)')}{label(367,182,'30 ms')}{label(72,182,'+6.0 V',red)}
  </>),
  2:drawing("Recorder connected at s",
    "A 6.0 kΩ resistor feeds s from 12 V. Another 6.0 kΩ resistor and the unknown recorder resistance each connect s to the same ground rail. The node voltage is 4.50 V.", 194, <>
    {path('M38 54H95 M151 54H322V78 M322 134V157H193V134 M193 78V54')}
    {circle(38,54,4)}{label(38,38,'12 V')}
    {ohm(123,54)}{label(123,37,'6.0 kΩ')}
    {dot(193,54)}{label(249,37,'s = 4.50 V',red)}
    {ohm(193,106,90)}{label(171,112,'6.0 kΩ',ink,'end')}
    {ohm(322,106,90)}{label(343,112,'R?',red,'start')}
    {dot(193,157)}{earth(193,157)}
    {path('M268 71H385V141H268Z',1,gray,'none','4 4')}{label(326,181,'Recorder',gray)}
  </>),
  3:drawing("Source between A and B",
    "The 1.50 V source has its positive terminal at B. A is fed through 2.00 kΩ from +12.0 V and supplies a 1.50 mA sink to ground. B returns through 1.00 kΩ.", 202, <>
    {path('M41 51H74 M130 51H214 M252 51H315V77 M315 133V163H157V124 M157 124V163')}
    {path('M157 51V86')}{circle(41,51,4)}{ohm(102,51)}
    {label(49,32,'+12.0 V')}{label(102,81,'2.00 kΩ')}
    {dot(157,51)}{label(157,35,'A')}{dot(315,51)}{label(315,35,'B')}
    {volt(233,51,180)}{label(233,25,'1.50 V',red)}
    {current(157,105,true)}{label(130,115,'1.50 mA',red,'end')}
    {ohm(315,105,90)}{label(336,110,'1.00 kΩ',ink,'start',15)}
    {dot(236,163)}{earth(236,163)}
  </>),
  5:drawing("Loop just after switching",
    "The resistor, capacitor and inductor form a single closed loop. The positive current reference is clockwise. The capacitor reference is positive at its upper plate. The signed initial voltage is −3 V.", 182, <>
    {path('M79 47H179 M235 47H307V84 M307 114V151H79V127 M79 71V47')}
    {winding(79,99,90)}{ohm(207,47)}{cap(307,99)}
    {label(207,29,'2 Ω')}{label(60,104,'0.50 H',ink,'end')}{label(331,105,'0.10 F',ink,'start')}
    {label(283,84,'+',red)}{label(283,124,'−',red)}
    {label(247,103,'−3 V',red)}{arrow(115,47,153,47,green,true)}{label(127,30,'+1 A',green)}
  </>),
  8:drawing("Points p and q on the rail",
    "A 4 mA current source injects from ground at p. An uninterrupted wire runs to q. The 2 and 3 kΩ branches descend from p and q respectively.", 185, <>
    {path('M69 73V38H307V64 M307 120V146H69V111 M197 38V64 M197 120V146')}
    {current(69,92)}{label(93,98,'4 mA',red,'start')}
    {dot(197,38)}{dot(307,38)}{label(197,23,'p')}{label(307,23,'q')}
    {ohm(197,92,90)}{label(217,98,'2 kΩ',ink,'start')}
    {ohm(307,92,90)}{label(327,98,'3 kΩ',ink,'start')}
    {dot(197,146)}{earth(197,146)}
  </>),
  9:drawing("Two meshes with a common branch",
    "Clockwise references I₁ and I₂ meet at a shared 4 Ω resistor. The left source is positive above, the right source positive below. The outer resistors are 2 and 6 Ω.", 201, <>
    {path('M55 87V43H104 M160 43H258 M314 43H365V87 M365 125V170H55V125 M210 43V78 M210 134V170')}
    {dot(210,43)}{dot(210,170)}{ohm(132,43)}{ohm(286,43)}{ohm(210,106,90)}
    {label(132,26,'2 Ω')}{label(286,26,'6 Ω')}{label(235,75,'4 Ω')}
    {volt(55,106,90)}{volt(365,106,-90)}
    {label(88,146,'2 V',red)}{label(329,146,'12 V',red)}
    {mesh(131,106,'I₁')}{mesh(289,106,'I₂')}
  </>),
  10:drawing("Port under test",
    "A test voltage holds node o relative to ground. A 4.0 kΩ branch and a dependent current source share those terminals. The diamond source injects upward with gain 0.10 mA per volt of node voltage.", 195, <>
    {path('M60 73V38H311V64 M311 120V148H60V111 M150 38V64 M150 120V148')}
    {volt(60,92,90)}{label(60,23,'Test')}{dot(150,38)}{label(150,23,'o',red)}
    {ohm(150,92,90)}{label(172,98,'4.0 kΩ',ink,'start')}
    {path('M311 64L334 92L311 120L288 92Z',1.7,ink,wash)}
    {arrow(311,104,311,80,red)}{label(311,26,'0.10 mA/V',red)}
    {dot(150,148)}{earth(150,148)}
  </>),
} satisfies Record<number,Drawing>
