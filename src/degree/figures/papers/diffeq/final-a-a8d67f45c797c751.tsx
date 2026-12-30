import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const surface=(x:number,b:number,y:number)=> <g>{path('M'+x+' '+y+'H'+b,1.5,inside)}{[x+20,b-50].map(k=><g key={k}>{path('M'+k+' '+(y+5)+'h28m-19 5h10',1.2,inside)}</g>)}</g>

export default {
  4:drawing("Load on the interval",
    "The prescribed load is 3 sin(2x) from zero to π. Endpoint data underneath refer to displacement. The unknown right value is b.", 237, <>
    {arrow(56,98,381,98,gray,true,1.3)}{arrow(56,160,56,20,gray,true,1.3)}
    {path('M56 42H131 M56 154H281 M206 93V104 M356 93V104',1,gray,'none','4 5')}
    {path(curve(t=>[56+300*t,98-56*Math.sin(2*Math.PI*t)]),2.5,inside)}
    {label(31,48,'3')}{label(31,159,'−3')}{label(40,105,'0')}{label(206,80,'π/2')}{label(356,124,'π')}{label(395,104,'x')}{label(300,37,'Load',inside)}
    {path('M56 193H356',3)}{node(56,193)}{node(356,193)}{label(72,221,'y(0) = 2')}{label(338,221,'y(π) = b')}
  </>),
  6:drawing("String at release",
    "The dimensionless release profile joins the fixed ends at x = 0 and x = 3 through the point (1, 2). No basis functions are superposed.", 196, <>
    {path('M57 145V30 M57 145H385',1.3,gray)}{path('M57 53H161V145',1.2,gray,'none','5 5')}
    {path('M57 145L161 53L369 145',2.8,inside)}{node(57,145)}{node(161,53)}{node(369,145)}
    {label(161,32,'(1, 2)',inside)}{label(57,174,'0')}{label(161,174,'1')}{label(369,174,'3')}{label(36,59,'2')}{label(399,151,'x')}
  </>),
  7:drawing("Normalized tank levels",
    "The tank starts at h = 9. A dashed line marks the target h = 4. The inflow is constant. The discharge term depends on the current level.", 215, <>
    {rect(119,54,174,126,wash,wash)}{path('M119 35V180H293V166 M293 146V35 M293 146H310 M293 166H310',2)}
    {surface(119,293,54)}{path('M119 124H293',1.7,inside,'none','4 5')}
    {arrow(163,14,163,49,inside,true)}{label(96,28,'Inflow 1',inside)}
    {arrow(290,156,380,156,inside,true)}{label(347,138,'√h',inside)}
    {label(73,60,'h = 9')}{label(73,130,'h = 4')}{label(73,185,'h = 0')}{label(206,202,'Height',gray)}
  </>),
  8:drawing("Gradient reference on a rod",
    "The derivatives at x = 0 and x = L are specified with respect to increasing x, measured to the right at both ends. Neither arrow represents heat flow.", 168, <>
    {rect(66,76,284,35,wash,ink,4)}
    {[66,350].map((x,i)=><g key={i}>{path('M'+x+' 57V120',1.2,gray,'none','4 5')}{label(x,142,i?'L':'0')}{label(x,26,'uₓ = g')}{arrow(x-34,45,x+34,45,inside,true,1.6)}</g>)}
    {label(210,51,'Increasing x',inside)}{label(207,100,'Rod')}
  </>),
  11:drawing("Observed crossings",
    "Two successive observations of zero displacement occur 0.50 s apart. Their absolute times and the intervening amplitudes are unspecified.", 147, <>
    {arrow(32,86,382,86,gray,true,1.4)}{span(91,320,55,86,'0.50 s')}{node(91,86)}{node(320,86)}
    {label(91,117,'x = 0')}{label(320,117,'x = 0')}{label(397,91,'t')}
  </>),
  15:drawing("Applied step",
    "The applied force changes from zero to seven at time two. The dashed connector marks the switch. The displacement and its derivatives are omitted.", 167, <>
    {arrow(54,121,376,121,gray,true,1.3)}{arrow(54,121,54,19,gray,true,1.3)}
    {path('M54 50H208V121',1.3,gray,'none','5 4')}{path('M54 121H208 M208 50H361',2.7,inside)}
    {label(54,146,'0')}{label(208,146,'2')}{label(33,56,'7')}{label(392,126,'t')}{label(277,32,'Forcing',inside)}
  </>),
  17:drawing("Two impulse events",
    "An impulse of +5 N·s acts at time zero. A second impulse J of unknown sign acts at 2π/3 seconds. No oscillation or cancellation is drawn.", 134, <>
    {arrow(32,67,380,67,gray,true,1.3)}{label(395,73,'t')}{circle(86,67,5,red,red)}{node(288,67)}
    {label(86,37,'+5 N·s',red)}{label(86,99,'0 s')}{label(288,37,'J')}{label(288,99,'2π/3 s')}
  </>),
  19:drawing("Temperature excess at release",
    "The profile at t = 0 is the sum of the three prescribed sine terms over zero to π. The vertical axis is temperature excess. The endpoints are both zero.", 221, <>
    {arrow(57,168,377,168,gray,true,1.3)}{arrow(57,168,57,17,gray,true,1.3)}
    {[4,8,12].map(k=><g key={k}>{path('M57 '+(168-11*k)+'H357',1,gray,'none','3 6')}{label(34,173-11*k,String(k),gray)}</g>)}
    {path(curve(t=>{const x=Math.PI*t;return [57+300*t,168-11*(6*Math.sin(x)+4*Math.sin(2*x)+3*Math.sin(3*x))]}),2.4,inside)}
    {label(57,197,'0')}{label(207,197,'π/2')}{label(357,197,'π')}{label(395,174,'x')}{label(312,66,'u(x, 0)',inside)}
  </>),
} satisfies Record<number,Drawing>
