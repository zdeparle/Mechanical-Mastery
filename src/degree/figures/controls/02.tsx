import {drawing,arrow,axis,circle,hub,label,path,rect,gray,ink,inside,motion,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Angles about a frictionless pivot",
    "The rod has length 0.5 m. Dashed vertical traces locate the mass directly below at zero and above at π. An inclined arm illustrates the angle measured from downward vertical, with gravity directed downward.",289,<>
    {axis(163,20,163,266)}
    {circle(163,38,9)}{circle(163,250,9)}
    {path('M163 38V250',1.8,inside,'none','5 5')}
    {path('M163 144L247.8 207.6',4)}
    {circle(247.8,207.6,9,wash)}
    {circle(163,144,7)}{circle(163,144,2.7,ink,ink)}
    {path('M163 191A47 47 0 0 0 200.6 172.2',1.65,motion)}
    {label(186,197,'θ',motion)}
    {label(142,43,'θ = π',inside,'end')}{label(142,255,'θ = 0',inside,'end')}
    {label(140,149,'Pivot',gray,'end')}
    {path('M212 181L251 139H278',1,gray)}{label(284,144,'0.5 m',ink,'start')}
    {arrow(247.8,217,247.8,270)}{label(261,252,'mg',red,'start')}
  </>),
  'example-2':drawing("Armature circuit and the opposing torques",
    "Current passes through a 2 ohm armature resistance. Back emf opposes the applied terminal voltage. On the mechanical side, viscous drag and an external 0.10 N·m load oppose a speed of 20 rad/s.",253,<>
    {path('M25 94V56H76L81 47L91 65L101 47L111 65L121 47L131 65L136 56H176V83 M176 159V194H25V148',1.7)}
    {circle(25,94,4)}{circle(25,148,4)}
    {label(46,99,'+')}{label(46,154,'−')}{label(25,127,'V')}
    {arrow(31,56,68,56,inside,true,1.6)}{label(50,43,'i',inside)}
    {label(108,33,'2 Ω')}
    {rect(214,115,84,12)}
    {circle(176,121,38,wash)}
    {label(176,104,'+')}{label(176,126,'E')}{label(176,149,'−')}
    {hub(320,121,42)}
    {path('M278 74A63 63 0 0 1 362 74',1.9,motion,'none','5 4')}
    {arrow(354,67,362,74,motion)}
    {label(320,40,'20 rad/s',motion)}
    {path('M278 168A63 63 0 0 0 362 168',1.9,red)}
    {arrow(354,175,362,168)}
    {label(320,212,'0.10 N·m + bω',red)}
    {label(177,227,'Back emf E',gray)}
  </>),
  'example-3':drawing("A local voltage model near 5 mm",
    "The measured voltage law curves upward. A vertical guide through 5 mm identifies the point of tangency. A second guide marks the 6 mm trial. The lines are shown without voltage readings at the trial.",226,<>
    {path('M44 20V180H396',1.4,gray)}
    {label(28,29,'V',gray)}
    {[5,6].map(n=><g key={n}>
      {path(`M${44+36*n} 49V180`,1,gray,'none','4 4')}
      {label(44+36*n,201,String(n))}
    </g>)}
    {path('M44 145Q206 113.5 368 53.65',2.4)}
    {path('M80 143.25L368 59.25',1.8,inside,'none','7 5')}
    {circle(224,101.25,4,inside,inside)}
    {label(105,65,'Sensor law')}
    {path('M104 74L115 130',1,gray)}
    {label(306,141,'Tangent',inside)}
    {path('M296 124L280 85',1,inside)}
    {label(44,201,'0')}{label(371,201,'x, mm',gray)}
  </>),
} satisfies Figures
