import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, arrow, span, hatch, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const surface=(x:number,b:number,y:number)=> <g>{path('M'+x+' '+y+'H'+b,1.5,inside)}{[x+20,b-50].map(k=><g key={k}>{path('M'+k+' '+(y+5)+'h28m-19 5h10',1.2,inside)}</g>)}</g>
const chart=(x:number,y:number,xLabel:string,yLabel:string)=><g>{arrow(x,y,393,y,gray,true,1.35)}{arrow(x,y,x,17,gray,true,1.35)}{label(x+13,25,yLabel,gray,'start')}{label(386,y+30,xLabel,gray,'end')}</g>
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const tick=(x:number,y:number,t:string)=><g>{path('M'+x+' '+y+'v6',1.15,gray)}{label(x,y+28,t)}</g>
const lineY=(x:number,y:number,n:string,w=354)=><g>{path('M'+x+' '+y+'H'+w,1,gray,'none','4 6')}{label(x-13,y+6,n,ink,'end')}</g>

export default {
  2:drawing("Two compression-only load cells",
    "Load cell L is at x = 0 and cell R is at x = 0.60 m. The open arrows indicate the upward directions that these contacts can push. They are reference arrows of arbitrary length.", 205, <>
    {rect(43,66,334,18,wash)}{[87,321].map((x,i)=><g key={x}>{rect(x-23,84,46,31,paper,ink,3)}{label(x,105,i?'R':'L')}{hatch(x-35,115,70,10)}{arrow(x,66,x,21,green,true)}</g>)}
    {label(205,43,'Upward only',green)}{span(87,321,165,128,'0.60 m')}{label(87,190,'x = 0')}
  </>),
  3:drawing("Steady heating of a liquid",
    "The stream enters at 18.0 L/min, gains 8.00 K and remains liquid. A separate arrow marks the thermal input whose power is unknown.", 153, <>
    {rect(142,67,140,58,wash,ink,4)}{label(212,103,'Liquid')}
    {arrow(19,96,142,96,inside,true)}{arrow(282,96,397,96,inside,true)}{arrow(212,16,212,66,red,true)}
    {label(82,73,'18.0 L/min')}{label(341,74,'+8.00 K')}{label(273,34,'Heat in',red)}
  </>),
  5:drawing("Scanner observation times",
    "The scanner reports positions at 0, 0.08 and 0.20 seconds. Positions and slopes are deliberately absent. Only the time intervals are represented.", 120, <>
    {arrow(21,54,391,54,gray,true,1.3)}
    {[47,167,347].map((x,i)=><g key={x}>{reading(x,54)}{label(x,86,['0','0.08','0.20'][i])}</g>)}{label(394,86,'s',gray)}{label(210,25,'Time',gray)}
  </>),
  6:drawing("Tank level for the event",
    "The starting level is 0.500 m above the bottom datum. The target is 2.00 m above that same datum, indicated by a dashed line. No sample between these levels is drawn.", 192, <>
    {rect(69,129,175,34,wash,wash)}{path('M68 16V164H245V16',2)}
    {surface(68,245,130)}{path('M68 28H263 M245 130H263 M245 164H263',1.4,inside,'none','4 4')}
    {label(326,35,'2.00 m',inside)}{label(326,136,'0.500 m')}{label(326,169,'0')}
  </>),
  9:drawing("Inlet and outlet readings",
    "Two sensors report inlet and outlet flow. Inlet reads 50.0 L/min with a ±0.50 L/min bound. The unknown outlet reading has a ±0.25 L/min bound. Both readings are positive.", 182, <>
    {path('M25 60H390 M25 92H390',1.6)}{arrow(148,76,272,76,inside,true)}
    {[89,331].map((x,i)=><g key={x}>{circle(x,76,24,wash)}{label(x,82,i?'?':'50.0')}{label(x,35,i?'Outlet':'Inlet')}{label(x,131,i?'±0.25':'±0.50')}</g>)}
    {label(210,162,'Readings and bounds in L/min',gray)}
  </>),
  10:drawing("Power channels by interval",
    "Electrical and mechanical powers share three intervals of 3, 2 and 2 seconds. Both channel averages are negative in the last interval. Solid dots label the electrical channel and hollow diamonds the mechanical channel.", 278, <>
    {arrow(49,170,392,170,gray,true,1.3)}{arrow(49,214,49,13,gray,true,1.3)}
    {path('M190 25V216 M284 25V216 M378 25V216',1,gray,'none','4 5')}
    {path('M49 35H190 M190 125H284 M284 192.5H378',2.6,inside)}
    {path('M49 71H190 M190 136.25H284 M284 206H378',2.55,red)}
    {reading(74,35)}{reading(74,71,false)}
    {label(121,26,'300',inside)}{label(121,95,'220',red)}{label(237,114,'100',inside)}{label(237,159,'75',red)}
    {label(331,186,'−50',inside)}{label(331,225,'−80',red)}
    {label(29,28,'W',gray)}{label(29,175,'0')}{label(119,258,'3 s')}{label(237,258,'2 s')}{label(331,258,'2 s')}
    {reading(74,117)}{label(131,123,'Electric',inside)}{reading(74,145,false)}{label(133,151,'Mech.',red)}
  </>),
  12:drawing("Small transverse offset",
    "A cable spans the horizontal run L and rises by h. The offset is enlarged for clarity. The two lengths to be compared are the sloping cable and its horizontal projection.", 197, <>
    {path('M51 129H330V52 M316 129V115H330',1.55,gray)}
    {path('M51 129L330 52',2.4,inside)}{node(51,129)}{node(330,52)}
    {height(371,52,129,339,'h')}{span(51,330,166,138,'L')}{label(158,70,'Cable',inside)}{label(289,25,'Offset NTS',gray)}
  </>),
  14:drawing("Water streams at a mixer",
    "The upper inlet is cold water at 20 °C. The lower inlet is hot water at 65 °C. The common outlet delivers 2.40 kg/s at 35 °C. Neither incoming flow is marked.", 192, <>
    {rect(155,40,94,109,wash,ink,12)}{label(202,100,'Mixer')}
    {arrow(26,61,155,61,inside,true)}{arrow(26,129,155,129,inside,true)}
    {arrow(249,95,393,95,inside,true)}
    {label(87,40,'Cold 20 °C')}{label(87,161,'Hot 65 °C')}{label(321,72,'35 °C')}{label(321,126,'2.40 kg/s')}
  </>),
  16:drawing("Alternative sampling pairs",
    "Each row shows two sample times equally spaced about the central time t. The half-spacings are 10, 20 and 40 milliseconds on a shared scale.", 208, <>
    {path('M239 32V172',1.2,gray,'none','5 5')}{label(239,23,'t')}
    {[10,20,40].map((h,i)=><g key={i} transform={'translate(239 '+(58+46*i)+')'}>{path('M-147 0H147',1.2,gray)}{reading(-3.4*h,0)}{reading(3.4*h,0)}{label(-187,5,String(h)+' ms')}</g>)}
    {label(103,187,'t − h')}{label(375,187,'t + h')}
  </>),
  17:drawing("Rising and falling calibration data",
    "Both sweeps include the 40 N and 80 N settings. Dots indicate measurements during increasing force. Diamonds indicate the decreasing-force readings. No intermediate estimate is marked.", 288, <>
    {chart(62,214,'N','V')}{lineY(62,154,'1')}{lineY(62,94,'2')}{lineY(62,34,'3')}
    {[185,308].map((x,i)=><g key={x}>{tick(x,214,i?'80':'40')}{reading(x,i?76:148)}{reading(x,i?52:136,false)}
    {label(x+32,i?97:169,i?'2.30':'1.10',inside)}{label(x+32,i?39:124,i?'2.70':'1.30',red)}</g>)}
    {reading(107,266)}{label(157,272,'Rising',inside)}{reading(234,266,false)}{label(286,272,'Falling',red)}
  </>),
  20:drawing("Fit rows and reserved observation",
    "Four training observations lie at 0, 1, 2 and 4 mm. The hollow diamond at 3.00 mm and 7.10 N is held apart from training. There is no fitted line.", 249, <>
    {chart(61,171,'mm','N')}
    {[5,10].map(k=><g key={k}>{lineY(61,171-13.5*k,String(k),334)}</g>)}
    {[0,1,2,3,4].map(x=><g key={x}>{tick(61+66*x,171,String(x))}</g>)}
    {[[0,1],[1,4],[2,4],[4,10]].map(([x,f])=><g key={x}>{reading(61+66*x,171-13.5*f)}</g>)}
    {reading(259,75.15,false)}{label(298,65,'7.10',red)}
    {reading(96,227)}{label(155,233,'Training',inside)}{reading(234,227,false)}{label(300,233,'Reserved',red)}
  </>),
} satisfies Record<number,Drawing>
