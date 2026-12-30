import {drawing, ink, wash, red, gray, motion, inside, path, rect, label, arrow, hatch, coil, type Drawing} from '../../Ink'

const surface=(x:number,b:number,y:number)=> <g>{path('M'+x+' '+y+'H'+b,1.5,inside)}{[x+20,b-50].map(k=><g key={k}>{path('M'+k+' '+(y+5)+'h28m-19 5h10',1.2,inside)}</g>)}</g>

export default {
  3:drawing("Tank at the start of the run",
    "Tracer-free liquid enters at 2 L/min. A single outlet draws 3 L/min from the mixed inventory, initially 18 L with 54 g of tracer. The initial level is schematic.", 194, <>
    {rect(121,78,155,75,wash,wash)}{surface(121,276,78)}
    {path('M120 42V154H277V138 M277 111V42 M277 111H303 M277 138H303',2)}
    {path('M35 27H163',2,inside)}{arrow(163,27,163,64,inside,true)}{arrow(296,124.5,384,124.5,inside,true)}
    {label(79,54,'2 L/min',inside)}{label(326,94,'3 L/min',inside)}{label(198,111,'54 g')}{label(198,136,'18 L')}{label(211,180,'Initial contents',gray)}
  </>),
  6:drawing("Actuator command",
    "The right hand side stays at zero up to t = 1. Its slope is then 4. A dashed line marks t = 3, the requested response time.", 188, <>
    {arrow(53,137,379,137,gray,true,1.25)}{arrow(53,137,53,22,gray,true,1.25)}
    {path('M53 137H144L371.5 22',2.7,inside)}{path('M326 45V144',1.1,gray,'none','4 5')}
    {label(53,162,'0')}{label(144,162,'1')}{label(326,162,'3')}{label(394,143,'t')}{label(224,62,'Slope 4',inside)}{label(105,31,'Input',gray)}
  </>),
  7:drawing("Finite input",
    "The input has height 3 between times 0 and 1. The output is requested at t = 2, after the input has fallen back to zero.", 176, <>
    {arrow(52,124,380,124,gray,true,1.3)}{arrow(52,124,52,21,gray,true,1.3)}{path('M52 124V49H189V124H366',2.55,inside)}
    {path('M326 43V131',1.1,gray,'none','4 5')}{label(30,55,'3',inside)}{label(52,150,'0')}{label(189,150,'1')}{label(326,150,'2')}{label(395,130,'t')}{label(119,33,'Input',gray)}{label(309,29,'Read output',gray)}
  </>),
  12:drawing("Stage at the impulse",
    "A spring and a viscous damper connect the wall to a 2.0 kg mass. Positive displacement is rightward. The single rightward impulse of 6.0 N·s acts at time zero.", 185, <>
    {hatch(31,44,16,98)}{coil(47,66,195,7,10)}{path('M47 119H107 M107 101V137 M107 101H142 M107 137H142 M126 106V132 M126 119H195',1.8)}
    {rect(195,45,86,97,wash,ink,4)}{label(238,99,'2.0 kg')}{arrow(281,90,390,90)}
    {label(338,65,'6.0 N·s',red)}{label(340,122,'t = 0',red)}{arrow(192,163,254,163,motion,true,1.5)}{label(276,169,'+x',motion)}
  </>),
} satisfies Record<number,Drawing>
