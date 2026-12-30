import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, support, coil, type Drawing} from '../../Ink'

const damper=(a:number,x:number,b:number)=><g transform={'translate('+(a+b)/2+' '+x+')'}>{path('M'+(a-b)/2+' 0H-17V-11H16 M-17 0V11H16',1.7)}{path('M3 -8V8M3 0H'+(b-a)/2,2)}</g>
const mount=(x:number,y:number,h:number)=><g transform={'translate('+x+' '+y+') rotate(90)'}>{coil(0,42,h,5,10)}{damper(0,-42,h)}</g>
const imbalance=(x:number,y:number)=><g>{circle(x,y,38,paper)}{path('M'+x+' '+y+'l21 -21',2,inside)}{circle(x,y,4,wash)}{circle(x+21,y-21,6,inside,inside)}</g>

export default {
  1:drawing("Reference levels on a vertical spring",
    "One vertical spring and hanging mass are shown at a possible position below both reference levels. The spring end is higher when unloaded than at the static equilibrium. The downward direction is positive.", 233, <>
    {hatch(47,15,156,12)}<g transform="translate(123 27) rotate(90)">{coil(0,0,141,8,13)}</g>
    {circle(123,183,15,wash)}
    {axis(142,92,392,92)}{axis(142,139,392,139)}
    {label(273,82,'Unloaded end')}{label(273,130,'Equilibrium')}
    {path('M139 168H303',1,gray,'none','4 4')}{label(269,195,'Spring end now',gray)}
    {arrow(54,59,54,165,motion)}{label(54,188,'Down',motion)}
  </>),
  3:drawing("A pair of positive crests",
    "Above a common zero line the first peak measures 18.0 mm and the second 12.0 mm. Their separation is 0.30 s. The trace in between is omitted.", 208, <>
    {path('M48 18V155H385',1)}
    {path('M113 155V56 M309 155V89',1.2,gray,'none','4 5')}
    {circle(113,56,5,inside,inside)}{circle(309,89,5,inside,inside)}
    {label(113,40,'18.0 mm',inside)}{label(309,73,'12.0 mm',inside)}
    {span(113,309,190,160,'0.30 s')}{label(31,160,'0')}{label(394,162,'t')}
  </>),
  5:drawing("Input and absolute limit",
    "The foundation oscillates vertically with peak 0.75 mm. A room-fixed instrument measures motion of the supported mass. Its permitted peak is 0.30 mm. No relative-motion reading is supplied.", 224, <>
    {hatch(50,16,145,11)}{rect(137,27,20,20,paper)}{path('M147 47V59',2,green)}
    {rect(64,63,168,45,wash)}{mount(148,108,71)}{rect(50,179,194,13,paper)}
    {label(147,92,'Mass')}{label(263,49,'Room probe',green,'start')}
    {label(263,77,'0.30 mm limit',green,'start')}{arrow(253,185,253,131,motion)}
    {label(265,152,'0.75 mm',motion,'start')}{label(265,178,'input',motion,'start')}
    {label(145,214,'Base',motion)}
  </>),
  6:drawing("Unbalance inside a machine",
    "A rotating eccentric mass produces unbalance U in the moving machine. A spring k and damper c connect the machine in parallel to a fixed foundation. The angle shown is arbitrary.", 245, <>
    {rect(104,19,199,99,wash,ink,5)}{imbalance(211,68)}{label(142,73,'M')}
    {path('M233 46L260 33H326',1,inside)}{label(337,38,'U',inside)}
    {mount(203,118,82)}{hatch(86,200,237,14)}
    {label(121,164,'k')}{label(281,164,'c')}{label(206,235,'Fixed')}
  </>),
  7:drawing("Just before an impulse",
    "A 4.0 kg mass is 6.0 mm right of equilibrium and traveling left at 0.050 m/s. The impulse acts to the right. Arrow lengths use different scales.", 205, <>
    {hatch(26,79,13,56)}{coil(39,108,192)}
    {rect(192,75,92,65,wash)}{label(238,114,'4.0 kg')}{path('M149 141H369',1.6)}
    {arrow(238,54,127,54,motion)}{label(180,37,'−0.050 m/s',motion)}
    {arrow(285,108,390,108)}{label(342,88,'+0.84 N·s',red)}
    {label(236,170,'+6.0 mm')}{label(220,195,'Separate scales',gray)}
  </>),
  8:drawing("Spring attachments on a lever",
    "Two springs are tangent to the paths of their lever pins in this view along the fixed horizontal axis. Their radii from the pivot are 0.20 and 0.30 m. The mass center lies at the pivot.", 245, <>
    {hatch(42,36,342,12)}<g transform="translate(75 48) rotate(90)">{coil(0,0,99)}</g>
    <g transform="translate(340 48) rotate(90)">{coil(0,0,99)}</g>
    {rect(63,147,289,16,wash,ink,6)}{circle(75,155,4)}{circle(340,155,4)}
    {support(181,155)}{label(181,135,'Pivot')}{label(77,25,'1500 N/m')}{label(340,25,'900 N/m')}
    {span(75,181,224,189,'0.20 m')}{span(181,340,224,189,'0.30 m')}
  </>),
  11:drawing("Axial positions for balancing",
    "The unbalance of 80 g·mm lies 120 mm from the first available plane. The far plane is at 300 mm and has a 40 mm correction radius. Lengths are drawn at one scale.", 233, <>
    {rect(35,98,348,14,paper)}{axis(15,105,403,105)}
    {rect(338,65,12,80,wash)}{axis(44,41,44,158)}{axis(164,41,164,158)}
    {arrow(164,105,164,44,inside)}{label(164,29,'80 g·mm',inside)}
    {path('M344 65H391V105H344',1,gray)}
    {label(365,51,'40 mm')}{label(61,82,'A')}{label(323,82,'B')}
    {span(44,164,171,142,'120 mm')}{span(44,344,214,175,'300 mm')}
  </>),
  12:drawing("Rising force through the readout time",
    "Applied force climbs linearly from zero to 20 N at 0.20 s. The vertical guide marks the requested readout time. No subsequent history is assumed.", 186, <>
    {path('M64 20V141H386',1.2)}
    {path('M64 47H333V141',1,gray,'none','5 4')}{path('M64 141L333 47',2.7,red)}
    {circle(333,47,4,paper,red,2)}{label(34,52,'20 N',red)}{label(81,25,'F',red)}
    {label(58,167,'0')}{label(333,168,'0.20 s')}{label(391,164,'t')}
  </>),
} satisfies Record<number,Drawing>
