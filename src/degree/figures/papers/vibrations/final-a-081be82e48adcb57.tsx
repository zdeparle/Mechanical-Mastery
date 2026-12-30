import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, support, coil, type Drawing} from '../../Ink'

const damper=(a:number,x:number,b:number)=><g transform={'translate('+(a+b)/2+' '+x+')'}>{path('M'+(a-b)/2+' 0H-17V-11H16 M-17 0V11H16',1.7)}{path('M3 -8V8M3 0H'+(b-a)/2,2)}</g>
const mount=(x:number,y:number,h:number)=><g transform={'translate('+x+' '+y+') rotate(90)'}>{coil(0,42,h,5,10)}{damper(0,-42,h)}</g>

export default {
  1:drawing("Two periods of applied force",
    "The force switches between +12 and −12 N, beginning with the positive half-cycle. The angular frequency of the fundamental is 20 rad/s.", 195, <>
    {path('M71 26V153M45 97H396',1.2)}
    {path('M71 47H147 M147 147H223 M223 47H299 M299 147H375',2.5,red)}
    {path('M147 47V147M223 47V147M299 47V147',1.3,red,'none','4 4')}
    {label(34,53,'+12 N',red)}{label(34,153,'−12 N',red)}
    {label(71,176,'0')}{label(223,176,'T')}{label(375,176,'2T')}{label(394,88,'t')}
    {label(213,24,'Force at 20 rad/s fundamental',red)}
  </>),
  4:drawing("Driven primary and absorber",
    "A 5.0 kg primary hangs from the 10,000 N/m spring in this model sketch. Only the primary receives a 24 N peak harmonic force. Its 800 N/m coupling spring carries the 0.50 kg absorber. Arrows define positive motion.", 260, <>
    {hatch(111,14,143,11)}
    <g transform="translate(182 25) rotate(90)">{coil(0,0,65,4,10)}</g>
    {rect(115,90,134,45,wash,ink,3)}{label(182,119,'5.0 kg')}
    <g transform="translate(182 135) rotate(90)">{coil(0,0,69,4,10)}</g>
    {rect(134,204,96,37,paper,inside,2)}{label(182,229,'0.50 kg',inside)}
    {label(221,63,'10,000 N/m',ink,'start')}{label(218,177,'800 N/m',ink,'start')}
    {arrow(127,37,127,89)}{label(78,60,'24 N',red)}
    {arrow(346,83,346,135,motion)}{arrow(346,191,346,237,motion)}{label(373,116,'X',motion)}{label(373,222,'Y',motion)}
  </>),
  5:drawing("Probes at different heights",
    "Two horizontal probes view the same side of the carriage at different levels. A horizontal excitation acts below its mass center G. The unloaded outline is schematic.", 206, <>
    {rect(147,23,154,151,wash,ink,7)}
    {axis(120,97,326,97)}{circle(224,97,6)}{circle(224,97,2,ink)}
    {label(239,83,'G')}
    {[53,138].map((y,i)=><g key={y}>{rect(49,y-10,51,20,paper)}{path('M100 '+y+'H141',2,green)}{label(78,y-18,'Probe '+(i+1),green)}</g>)}
    {arrow(394,142,301,142)}{label(352,129,'Force',red)}
  </>),
  7:drawing("One maximum and one minimum",
    "A positive peak of 10 mm precedes the negative extremum of −7.50 mm by 0.080 s. Time is measured from the positive peak. The two markers share the same vertical scale.", 218, <>
    {path('M43 30V166 M43 110H390',1.3,gray)}
    {path('M112 50V110 M309 110V155',1,gray,'none','4 4')}
    {circle(112,50,5,paper,inside,2)}{circle(309,155,5,paper,inside,2)}
    {label(112,32,'+10 mm',inside)}{label(294,181,'−7.50 mm',inside)}
    {label(28,116,'0')}{label(389,99,'t')}{span(112,309,85,112,'0.080 s')}
  </>),
  13:drawing("Motor and fixed foundation",
    "A harmonic force at 90 rad/s acts on the 8.0 kg motor. The 7200 N/m spring and 96 N·s/m damper connect it to one fixed foundation. The measured motor motion has peak amplitude 0.80 mm.", 226, <>
    {rect(120,66,171,51,wash,ink,4)}{label(206,97,'8.0 kg')}
    {mount(205,117,77)}{hatch(82,194,246,16)}
    {label(110,161,'7200 N/m',ink,'end')}{label(281,161,'96 N·s/m',ink,'start')}
    {arrow(167,15,167,66)}{label(108,32,'90 rad/s',red)}
    {arrow(307,117,307,60,motion)}{label(340,44,'0.80 mm',motion)}
  </>),
  15:drawing("Trial unbalance retained",
    "With a common reference, the original displacement ends at (3, 1) μm. The reading with the trial U in place ends at (4, 3) μm. The trial stays on the rotor.", 208, <>
    {path('M73 17V160H392',1.3)}
    {arrow(73,160,187,122,inside,true)}{arrow(73,160,225,46,green,true)}
    {label(197,129,'3 + i',inside,'start')}{label(238,49,'4 + 3i',green,'start')}
    {label(239,74,'Trial U retained',green,'start')}{label(55,29,'Im')}{label(384,184,'Re')}{label(168,192,'Scale in μm',gray)}
  </>),
  16:drawing("A link joining moving points",
    "The viscous damper spans points 1 and 2 with coefficient 12 N·s/m. Each coordinate takes rightward displacement as positive. Modal entries are signed and use the given common scale.", 176, <>
    {rect(58,75,57,42,wash)}{rect(305,75,57,42,wash)}
    {label(86,102,'1')}{label(334,102,'2')}{damper(115,96,305)}{label(210,68,'12 N·s/m',inside)}
    {arrow(50,39,123,39,motion)}{arrow(297,39,370,39,motion)}
    {label(86,153,'φ₁ = 1')}{label(334,153,'φ₂ = −0.50')}
  </>),
  17:drawing("Two positive impulses",
    "The first impulse is 0.24 N·s and the second is 0.18 N·s. They are separated by one third of the natural period Tₙ. Arrows encode impulse, with no duration implied.", 207, <>
    {path('M35 141H387',1.4)}{label(395,147,'t')}
    {arrow(99,141,99,45)}{arrow(309,141,309,69)}
    {label(99,29,'0.24 N·s',red)}{label(309,54,'0.18 N·s',red)}
    {span(99,309,188,150,'Tₙ / 3')}
  </>),
  18:drawing("Two connections to the absorber",
    "The harmonic drive acts only on the primary. A spring k and damper c act in parallel between the primary and absorber m. The primary support is outside this detail.", 194, <>
    {rect(117,29,79,106,wash,ink,3)}{rect(324,29,63,106,paper,inside,3)}
    {arrow(25,82,117,82)}{label(66,66,'Drive',red)}
    {coil(196,56,324)}{damper(196,108,324)}
    {label(261,31,'k')}{label(261,140,'c')}{label(355,89,'m')}
    {label(156,166,'Primary')}{label(355,166,'Absorber')}
  </>),
  19:drawing("Midspan mass and trial function",
    "A uniform simply supported beam carries an added point mass of 2.0 kg at its center. A separate plot below shows the given half sine normalized to unity at that station.", 237, <>
    {rect(39,62,342,10,wash)}{support(54,67)}{support(366,67,true)}
    {circle(210,52,10,inside,inside)}{label(210,30,'2.0 kg',inside)}{label(104,45,'6.0 kg beam')}
    {path('M54 133V198H366 M210 108V198',1,gray,'none','5 4')}
    {path(Array.from({length:81},(_,i)=>(i?'L':'M')+(54+312*i/80)+' '+(198-64*Math.sin(Math.PI*i/80))).join(''),2,inside)}
    {label(210,124,'1',inside)}{label(54,220,'0')}{label(210,220,'L / 2')}{label(366,220,'L')}
  </>),
} satisfies Record<number,Drawing>
