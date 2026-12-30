import {drawing, ink, paper, wash, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const dot=(x:number,y:number)=>circle(x,y,3,ink)
const cap=(x:number,y:number,leads=33)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -'+leads+'V-5 M0 5V'+leads,1.8)}{path('M-20 -5H20 M-20 5H20',2.7)}</g>
const resistor=(x:number,y:number,vert=false)=><g transform={'translate('+x+' '+y+') rotate('+(vert?90:0)+')'}>{path('M-36 0H-24L-20 -8L-12 8L-4 -8L4 8L12 -8L20 8L24 0H36',1.8)}</g>
const charge=(x:number,y:number,s:string,c=ink)=><g>{circle(x,y,14,paper,c,2)}{label(x,y+5,s,c)}</g>
const normal=(x:number,y:number,up=true,color=inside)=><g>{circle(x,y,10,paper,color,1.65)}{up?circle(x,y,2.8,color,color):path('M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12',1.8,color)}</g>

export default {
  1:drawing("Quarter-annulus viewed from +z",
    "Starting at the lower right, the current goes counterclockwise around the larger arc, inward along the vertical radius, clockwise around the smaller arc and outward horizontally. Both arcs share center O.", 263, <>
    {path('M278 212A180 180 0 0 0 98 32V152A60 60 0 0 1 158 212H278',2.5,inside)}
    {path('M216.1 76.2L229.5 79L222.5 88Z M98 113L92 100H104Z M145.3 175.1L132 172L140 163Z M226 212L213 206V218Z',1,inside,inside)}
    {node(98,212)}{label(78,234,'O')}{label(211,155,'3.0 A',inside)}
    {path('M254 122L319 65 M115 154L67 131',1.1,gray)}{label(343,51,'0.12 m')}{label(50,119,'0.040 m')}{label(321,235,'View from +z',gray)}
  </>),
  2:drawing("Loop and field at one instant",
    "The field points toward the viewer and grows at 0.10 T/s. The circular loop is shrinking at 0.030 m/s. Positive emf is defined counterclockwise in this view. No induced current is assigned.", 225, <>
    {circle(114,111,87,'none',ink,2)}{path('M114 111H201',1.25,gray)}{dot(114,111)}{normal(108,63)}{label(156,137,'0.20 m')}
    {label(302,35,'B out · 0.50 T',inside)}{label(302,62,'+0.10 T/s',inside)}{label(302,110,'Radius rate')}{label(302,135,'−0.030 m/s')}{label(294,187,'Positive is CCW',gray)}
  </>),
  4:drawing("Two disks in one plane",
    "The smaller disk reaches 0.40R from the common center. Both surfaces have the same positive normal. Only the total displacement current through the full disk is supplied.", 218, <>
    {circle(143,109,90,'none',ink,1.8)}{circle(143,109,36,wash,inside,1.8)}{path('M143 109H233 M143 109V73',1.2,gray)}{dot(143,109)}
    {label(205,100,'R')}{label(304,164,'0.40R',inside)}{path('M169 134L270 157',1.1,inside)}{label(326,73,'Full disk')}{label(326,97,'+0.80 A')}
  </>),
  5:drawing("Perturbations of the test charge",
    "Two equal positive source charges sit at equal distances from the positive test charge. The dashed cross line through it is perpendicular to the source axis. Only the initial positions are shown.", 185, <>
    {axis(23,94,400,94)}{axis(210,22,210,159)}{charge(72,94,'+')}{charge(348,94,'+')}{charge(210,94,'+',inside)}
    {label(72,134,'Fixed')}{label(348,134,'Fixed')}{label(210,142,'Test',inside)}
    {path('M210 76H228V94',1.2,gray)}
  </>),
  6:drawing("Object and screen positions",
    "A flat object and screen are 0.90 m apart. The object is upright and the image is inverted at twice the height. Their common axis is horizontal. The intervening lens is deliberately unlocated.", 234, <>
    {axis(32,96,369,96)}{arrow(82,96,82,60,ink)}{arrow(317,96,317,168,inside)}{rect(320,47,7,130,wash)}
    {label(84,31,'Object')}{label(56,85,'h')}{label(319,28,'Screen')}{label(292,137,'2h',inside)}{label(231,163,'Inverted',inside)}
    {span(82,317,210,181,'0.90 m')}{label(185,77,'Lens omitted',gray)}
  </>),
  7:drawing("One enclosing surface",
    "Both fixed point charges and a metal inclusion of unknown net charge sit inside the same closed surface. No source is on the surface. Total outward flux is negative.", 218, <>
    {path('M36 103C36 6 386 -10 386 104S36 204 36 103Z',1.65,inside,'none','7 4')}
    {dot(110,93)}{dot(286,71)}{label(112,122,'+6.0 nC')}{label(289,54,'−4.0 nC')}
    {rect(175,103,123,49,wash,ink,22)}{label(236,133,'Metal Q?')}{label(210,208,'Closed surface',inside)}
  </>),
  8:drawing("Analyzer settings in the same view",
    "Both dashed references point along the original polarization. The first transmission axis is 30° counterclockwise from that reference and the second is 60° counterclockwise from it.", 209, <>
    {[111,303].map((x,i)=><g key={x}>{circle(x,94,65,'none',gray)}{axis(x-79,94,x+79,94)}<g transform={'translate('+x+' 94) rotate('+(i?-60:-30)+')'}>{path('M-65 0H65',2.5,inside)}</g>{dot(x,94)}{label(x,23,i?'2 · +60°':'1 · +30°',inside)}</g>)}
    {label(210,189,'Reference is initial polarization',gray)}
  </>),
  12:drawing("One contour around both wires",
    "A closed contour surrounds two piercing wires carrying currents of equal magnitude. One current comes out of the page and the other goes in. The shape of the contour is illustrative.", 207, <>
    {path('M41 94C41 37 150 70 216 36S393 32 375 112S197 157 129 168S41 130 41 94Z',1.65)}
    {normal(129,99)}{normal(284,91,false)}{label(129,134,'I out',inside)}{label(284,126,'I in',inside)}
    {label(223,191,'Closed path in page',gray)}
  </>),
  13:drawing("Measured resistor current",
    "The current starts at −2.0 A and ends at +4.0 A at time 3.0 s. The record is linear over that entire interval. Time increases rightward.", 237, <>
    {arrow(94,198,94,19,gray,true,1.25)}{arrow(67,139,382,139,gray,true,1.25)}
    {path('M94 191L332 35',2.3,inside)}{path('M94 35H332V153',1.2,gray,'none','4 4')}
    {node(94,191)}{node(332,35)}{label(46,40,'+4.0 A')}{label(46,198,'−2.0 A')}{label(78,159,'0')}{label(331,176,'3.0 s')}{label(398,145,'t',gray)}{label(201,224,'R = 4.0 Ω')}
  </>),
  14:drawing("Coil feeding a resistive input",
    "The coil emf e has the upper reference terminal positive. Its series resistance is 12 Ω. The input is 48 Ω and its terminal voltage reads +0.144 V in this polarity. Inductance is neglected.", 213, <>
    {circle(73,119,28)}{path('M73 91V55H132 M204 55H280V83 M280 155V183H73V147',1.8)}{resistor(168,55)}{resistor(280,119,true)}
    {label(73,115,'+')}{label(73,140,'−')}{label(27,125,'e')}{label(168,36,'12 Ω')}{label(232,125,'48 Ω')}{label(353,125,'+0.144 V',inside)}
    {label(313,79,'+',inside)}{label(313,168,'−',inside)}
  </>),
  15:drawing("Successive terminal tests",
    "The two terminals of the same source are first open at 8.0 V, then connected to 12 kΩ at 6.0 V, then connected to 5.0 μF alone. Each panel represents a separate test.", 203, <>
    {[22,157,292].map((x,i)=><g key={x}>{rect(x,61,41,70,wash,ink,4)}{label(x+20,84,'+')}{label(x+20,121,'−')}{path('M'+(x+20)+' 61V42h67 M'+(x+20)+' 131v19h67',1.7)}
    {node(x+87,42)}{node(x+87,150)}{label(x+48,24,['Open','12 kΩ','5.0 μF'][i])}</g>)}
    {path('M244 47V60 M244 132V145',1.8)}{resistor(244,96,true)}{cap(379,96,49)}
    {label(73,180,'8.0 V')}{label(205,180,'6.0 V')}{label(342,180,'Capacitor')}
  </>),
  17:drawing("Incoming motion resolved along the field",
    "The component parallel to the uniform 0.50 T field is 6.0 m/s and the perpendicular component is 8.0 m/s. The plane is chosen to contain both. No particle charge sign has been selected.", 215, <>
    {arrow(73,166,169,166,motion)}{arrow(73,166,73,38,motion)}{path('M73 152H87V166',1.25,gray)}{dot(73,166)}
    {arrow(206,91,361,91,inside,true)}{label(278,73,'B = 0.50 T',inside)}{label(118,100,'8.0 m/s',motion)}{label(140,193,'6.0 m/s',motion)}
  </>),
  19:drawing("Two traversals of one cell",
    "An illustrative folded path shows light passing through a 12.0 mm cell on both its outward and return journeys. The lines are separated for clarity. The equal-length reference arm is omitted.", 188, <>
    {rect(145,46,106,83,wash,inside,2)}{hatch(361,31,15,116)}
    {path('M36 69H361 M36 107H361',1.55,ink)}{arrow(82,69,123,69,motion)}{arrow(123,107,82,107,motion)}
    {label(199,25,'Two passes')}{span(145,251,167,132,'12.0 mm')}{label(69,51,'Out')}{label(73,136,'Return')}
  </>),
} satisfies Record<number,Drawing>
