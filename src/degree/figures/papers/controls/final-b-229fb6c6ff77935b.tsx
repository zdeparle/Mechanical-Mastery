import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Stage load and force convention",
    "The actuator applies a signed force of 5u N. Its positive direction and the +6 N load point right. The stage is connected to a 2 N/mm spring, with x positive to the right. The black arrow marks the actuator direction for u greater than zero.",187,<>
    {hatch(380,56,11,80)}
    {rect(137,58,109,76,wash,ink,3)}
    {coil(246,96,380,7)}
    {path('M95 134H285 M104 140H273',1.6)}
    {label(191,103,'Stage')}
    {arrow(150,29,229,29,motion,true)}{label(240,34,'+x',motion,'start')}
    {arrow(33,79,132,79,ink,true,1.6)}
    {label(79,65,'If u > 0',ink,'middle',15)}
    {arrow(33,116,132,116)}{label(80,103,'+6 N',red)}
    {label(313,66,'2 N/mm')}
    {label(208,172,'Positive force directions',gray,'middle',14)}
  </>),
  5:drawing("Requested and applied commands",
    "The request v branches before the limiter. The plant receives the applied command u. The observer receives v and the measured output y = x, and supplies the estimate x hat.",182,<>
    {arrow(16,49,108,49,ink,false,1.6)}{label(35,33,'v')}
    {rect(109,27,86,44,wash,ink,2)}{label(152,55,'Limiter')}
    {arrow(196,49,256,49,ink,false,1.6)}{label(227,34,'u',red)}
    {rect(257,27,69,44,wash,ink,2)}{label(291,55,'Plant')}
    {arrow(327,49,406,49,ink,false,1.6)}{label(370,33,'y = x')}
    {circle(65,49,3,ink)}{path('M65 49V136',1.6)}
    {arrow(65,136,157,136,ink,false,1.6)}{label(102,122,'v')}
    {rect(158,114,117,44,wash,ink,2)}{label(216,142,'Observer')}
    {circle(356,49,3,ink)}{path('M356 49V92H237',1.6)}
    {arrow(237,92,237,113,ink,false,1.6)}{label(333,83,'y')}
    {arrow(276,136,383,136,inside,false,1.6)}{label(393,142,'x̂',inside)}
  </>),
  6:drawing("Two shafts with viscous friction",
    "The motor shaft runs five times as fast as the wheel. Motor inertia is 0.004 kg·m² with viscous coefficient 0.020 N·m·s/rad. Wheel inertia is 0.12 kg·m² with coefficient 0.50 N·m·s/rad.",205,<>
    {rect(37,62,340,14)}
    {rect(32,41,94,56,wash,ink,8)}{rect(178,36,64,66,wash,ink,2)}
    {rect(319,24,32,90,wash,ink,4)}
    {path('M330 24V114 M340 24V114',1,gray)}
    {axis(267,69,405,69)}
    {label(79,74,'Motor')}{label(210,75,'5 to 1',ink,'middle',14)}
    {label(379,29,'Wheel',ink,'middle',14)}
    {label(79,131,'0.004',inside)}{label(335,131,'0.12',inside)}
    {label(210,131,'J  kg·m²',gray,'middle',15)}
    {label(79,165,'0.020')}{label(335,165,'0.50')}
    {label(210,165,'b  N·m·s/rad',gray,'middle',15)}
    {path('M26 146H394',1,gray,'none','3 5')}
  </>),
  9:drawing("Sensor noise and actuator command",
    "With zero reference the controller of gain 4 acts on the negative measured signal. The actuator command u precedes plant P. A noise tone of peak 0.030 enters the return signal before feedback subtraction.",212,<>
    {arrow(12,47,59,47,ink,false,1.6)}{label(30,31,'0')}
    {circle(74,47,14)}{label(54,34,'+')}{label(91,75,'−')}
    {arrow(89,47,127,47,ink,false,1.6)}{rect(128,27,50,40)}
    {label(153,53,'4')}
    {arrow(179,47,252,47,ink,false,1.6)}{label(216,34,'u',inside)}
    {rect(253,27,63,40)}{label(284,53,'P')}
    {arrow(317,47,400,47,ink,false,1.6)}
    {label(381,34,'y')}{circle(351,47,3,ink)}
    {path('M351 47V126',1.6)}{arrow(351,126,243,126,ink,false,1.6)}
    {circle(228,126,14)}{label(250,115,'+')}{label(246,155,'+')}
    {arrow(228,187,228,141)}{label(240,194,'Peak 0.030',red,'start')}
    {path('M214 126H74',1.6)}{arrow(74,126,74,62,ink,false,1.6)}
  </>),
  16:drawing("Command timing within sample k",
    "Two schedules share one interval of length h. Immediate application uses the new command throughout. The split hold uses the previous command over the first quarter and the new one for the rest. Heights carry no amplitude information.",172,<>
    {rect(113,43,288,36,paper,ink)}
    {rect(113,97,72,36,wash,ink)}
    {rect(185,97,216,36,paper,ink)}
    {label(99,66,'Immediate',ink,'end')}{label(99,121,'Split',ink,'end')}
    {label(257,66,'New',inside)}{label(149,120,'Prior')}{label(293,120,'New',inside)}
    {span(113,401,30,39,'h')}
    {path('M113 133V142M185 133V142M401 133V142',1,gray)}
    {label(113,160,'0')}{label(185,160,'h/4')}{label(401,160,'h')}
  </>),
} satisfies Record<number,Drawing>
