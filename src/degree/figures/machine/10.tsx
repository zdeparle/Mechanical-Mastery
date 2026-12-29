import {drawing,arrow,axis,circle,hatch,hub,label,path,rect,gray,ink,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Drum and carriage during acceleration",
    "A belt leaves the top of a 25 mm radius drum and draws an 8 kg carriage to the left. Acceleration is 2 m/s² in the direction of travel and a 12 N resistance opposes it. Two ideal reductions, 3 and 6, are compared.",252,<>
    {hub(95,143,57)}
    {path('M38 143A57 57 0 0 1 95 86H251',3)}
    {path('M95 143L135.3 183.3 M132 174L135.3 183.3L126 180',1.2)}
    {path('M135 183L158 200H174',1,gray)}
    {label(180,205,'25 mm',ink,'start')}
    {rect(251,62,104,52,wash,ink,4)}
    {label(303,93,'8 kg')}
    {rect(213,124,188,11)}
    {hatch(222,135,28,10)}{hatch(365,135,28,10)}
    {circle(267,119,5)}{circle(339,119,5)}
    {arrow(348,43,253,43,motion)}{label(301,28,'2 m/s²',motion)}
    {arrow(355,86,409,86)}{label(382,71,'12 N',red)}
    {path('M95 143L50 47H25',1,gray)}
    {label(23,36,'Ideal drive',ink,'start')}
    {label(210,238,'Motor turns per drum turn · 3 or 6',gray,'middle',14)}
  </>),
  'problem-2':drawing("Slowing while turning forward",
    "A motor with inertia 0.001 kg·m² drives a load with inertia 0.040 kg·m² through a reduction of four. Viewed at the output the positive velocity is clockwise, acceleration is −100 rad/s² and resistance is 2 N·m opposing the velocity.",239,<>
    {rect(39,68,128,14)}{rect(238,68,29,14)}{path('M280 24V150',1,gray,'none','3 4')}
    {rect(15,43,81,64,wash,ink,6)}
    {[28,37,46,55,64,73,82].map(x=><g key={x}>{path(`M${x} 48V102`,1,gray)}</g>)}
    {rect(136,31,117,88,paper,ink,4)}
    {axis(8,75,133,75)}{axis(255,75,271,75)}{label(195,80,'g = 4')}
    {hub(337,75,35)}
    {path('M299 45A49 49 0 0 1 375 45',1.9,motion,'none','5 4')}
    {arrow(368,37,375,45,motion)}
    {path('M375 106A49 49 0 0 1 299 106',1.9,red)}
    {arrow(368,114,375,106)}
    {label(337,18,'ω > 0',motion)}{label(337,150,'2 N·m',red)}
    {label(58,134,'Motor')}{label(58,155,'0.001 kg·m²',ink,'middle',15)}
    {label(209,190,'Output end · J = 0.040 kg·m²')}{label(209,220,'Output α = −100 rad/s²',motion)}
  </>),
  'problem-4':drawing("Signed torque over one repeat",
    "The drive delivers +3 N·m from 0 to 0.20 s, −1 N·m over the next 0.45 s and zero for 0.35 s, making a one-second cycle. Dashed verticals delimit the three intervals.",220,<>
    {path('M53 25V167 M48 122H388',1.3)}
    {label(49,18,'Torque, N·m',ink,'start')}
    {[117,261,373].map(x=><g key={x}>{path(`M${x} 36V174`,1,gray,'none','5 4')}</g>)}
    {path('M53 44H117V148H261V122H373',2.45,red)}
    {label(30,50,'+3',red)}{label(30,128,'0')}{label(30,154,'−1',red)}
    {[53,117,261,373].map((x,i)=><g key={x}>{label(x,191,['0','0.20','0.65','1.00'][i])}</g>)}
    {label(210,212,'Time, s')}
  </>),
} satisfies Figures
