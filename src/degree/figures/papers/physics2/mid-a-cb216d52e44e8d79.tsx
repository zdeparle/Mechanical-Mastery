import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const triad=(x:number,y:number)=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,-29.445,17,gray,true,1.3)}{arrow(0,0,29.445,17,gray,true,1.3)}{arrow(0,0,0,-34,gray,true,1.3)}{label(-40,26,'x',gray)}{label(40,26,'y',gray)}{label(0,-45,'z',gray)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 14H9 M-4 19H4',1.65)}</g>
const dot=(x:number,y:number)=>circle(x,y,3,ink)
const cap=(x:number,y:number,leads=33)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -'+leads+'V-5 M0 5V'+leads,1.8)}{path('M-20 -5H20 M-20 5H20',2.7)}</g>
const resistor=(x:number,y:number,vert=false)=><g transform={'translate('+x+' '+y+') rotate('+(vert?90:0)+')'}>{path('M-36 0H-24L-20 -8L-12 8L-4 -8L4 8L12 -8L20 8L24 0H36',1.8)}</g>
const charge=(x:number,y:number,s:string,c=ink)=><g>{circle(x,y,14,paper,c,2)}{label(x,y+5,s,c)}</g>
const normal=(x:number,y:number,up=true,color=inside)=><g>{circle(x,y,10,paper,color,1.65)}{up?circle(x,y,2.8,color,color):path('M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12',1.8,color)}</g>

export default {
  1:drawing("Uniformly charged segment",
    "The field point is at x = 0. The insulating rod lies entirely to its right between x = 0.10 m and x = 0.40 m. Its charge density is positive everywhere.", 149, <>
    {arrow(24,73,383,73,gray,true,1.3)}{rect(122,62,210,22,wash,inside,9)}{[0,1,2,3,4,5,6].map(i=><g key={i}>{label(137+30*i,79,'+',inside)}</g>)}{node(52,73)}
    {label(228,41,'+2.0 nC/m',inside)}{label(398,78,'x',gray)}
    {path('M122 89V110 M332 89V110 M52 85V110',1,gray)}{label(122,132,'0.10 m')}{label(332,132,'0.40 m')}{label(52,132,'0')}
  </>),
  2:drawing("Two cavities before grounding",
    "The metal is one continuous body carrying −3 nC before connection. A fixed +5 nC charge sits in one closed cavity, a fixed −4 nC charge in the other. Neither touches the metal. The ground switch is still open.", 211, <>
    {rect(25,26,276,161,wash,ink,24)}{circle(96,91,45)}{circle(227,91,45)}{circle(96,80,5,inside,inside)}{circle(227,80,5,inside,inside)}
    {label(96,111,'+5 nC')}{label(227,111,'−4 nC')}{label(160,165,'Metal −3 nC')}
    {path('M301 93H357L383 123 M357 134V162',1.8)}{node(357,93)}{node(357,134)}{ground(357,162)}{label(359,67,'Open',gray)}
  </>),
  4:drawing("Capacitors before connection",
    "A dot denotes the marked terminal on each isolated capacitor. The initial voltage from dot to unmarked end is +12 V for 4.0 μF and −6 V for 2.0 μF. The two dots will be connected together.", 202, <>
    {[114,302].map((x,i)=><g key={x}>{cap(x,105,46)}{circle(x,59,5,inside,inside)}{node(x,151)}{label(x-39,111,i?'2.0 μF':'4.0 μF',ink,'end')}{label(x+32,111,i?'−6 V':'+12 V',inside,'start')}</g>)}
    {label(208,30,'Filled dots are marked',inside)}{label(208,188,'Before connection',gray)}
  </>),
  5:drawing("Current through the ribbon",
    "The current is along positive x. Looking at the cross section from the positive x side, the ribbon is 5.0 mm wide and 0.20 mm thick. Conventional current points out of the page. Thickness is exaggerated.", 195, <>
    {rect(65,77,232,36,wash)}{normal(181,95)}{height(350,77,113,300,'0.20 mm')}{span(65,297,149,116,'5.0 mm')}
    {label(191,23,'1.6 A toward viewer · +x',inside)}{label(194,175,'Thickness NTS',gray)}
  </>),
  6:drawing("Step source with a finite meter",
    "The step source feeds the upper junction through a resistor R. The capacitor C and meter resistance R each run from that junction to ground. The ideal meter comparison omits the resistance branch.", 209, <>
    {path('M41 53H81 M153 53H296V67 M296 139V163H187V136 M187 53V70',1.85)}{resistor(117,53)}{resistor(296,103,true)}{cap(187,103)}{dot(187,53)}{dot(187,163)}{ground(187,163)}{node(41,53)}
    {label(47,28,'0 → V')}{label(117,38,'R')}{label(146,108,'C')}{label(319,107,'R')}{label(323,152,'Meter',gray,'start')}
  </>),
  8:drawing("Rigid dipole on the x axis",
    "The negative charge sits at −a and the positive charge at +a, equidistant from the origin. A separate reference shows the prescribed field direction. Field magnitudes at the two sites are not plotted.", 161, <>
    {arrow(29,87,389,87,gray,true,1.35)}{path('M102 87H310',3)}{charge(102,87,'−')}{charge(310,87,'+')}{path('M206 78V96',1.3)}
    {label(100,60,'−q')}{label(310,60,'+q')}{label(206,123,'0')}{label(102,123,'−a')}{label(310,123,'+a')}{label(403,92,'x',gray)}
    {label(176,27,'Field along +x',inside)}{arrow(256,22,313,22,inside,true,1.6)}
  </>),
  9:drawing("Box in the positive octant",
    "The box starts at the origin. Edge lengths are 0.30 m along x, 0.40 m along y and 0.50 m along z. The rear edges leading to the origin are dashed.", 282, <>
    {path('M136.647 68L199 32L282.138 80L219.785 116Z M136.647 68V188L219.785 236L282.138 200V80 M219.785 116V236',1.8)}
    {path('M136.647 188L199 152L282.138 200 M199 152V32',1.1,gray,'none','5 4')}{node(199,152)}
    {triad(66,138)}{label(181,146,'O')}{label(117,39,'x 0.30 m')}{label(225,267,'y 0.40 m')}{label(337,151,'z 0.50 m')}
    {path('M123 45L164 52 M182 249L170 208 M292 146H282',1,gray)}
  </>),
  11:drawing("Slab viewed along a plate edge",
    "The slab occupies the full plate gap over 40% of the area. This representative rectangular plan has constant depth into the page. The other area contains vacuum. Neither a second gap nor a conductor divides the areas.", 198, <>
    {rect(50,67,320,8,ink)}{rect(50,145,320,8,ink)}{rect(50,75,128,70,wash,inside)}{span(50,178,45,65,'40%')}
    {label(114,116,'εᵣ = 5',inside)}{label(274,116,'Vacuum')}{label(210,184,'Empty gap 12 pF',gray)}
  </>),
  12:drawing("Charging from a negative initial voltage",
    "The divider runs from +12 V through 6 kΩ and 3 kΩ to ground. At time zero a 20 μF capacitor joins the divider node. The ungrounded plate initially has potential −2.0 V.", 248, <>
    {path('M42 58H77 M149 58H200 M176 58V96 M176 168V205H307V165 M245 58H307V99 M200 58L238 35',1.8)}{resistor(113,58)}{resistor(176,132,true)}{cap(307,132)}{dot(176,58)}{node(42,58)}{node(200,58)}{node(245,58)}{ground(176,205)}
    {label(41,35,'+12 V')}{label(113,39,'6 kΩ')}{label(125,138,'3 kΩ')}{label(250,138,'20 μF')}{label(358,97,'−2.0 V',inside)}{label(312,29,'t = 0')}
  </>),
} satisfies Record<number,Drawing>
