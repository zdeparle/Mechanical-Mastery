import {drawing,arrow,hub,label,path,rect,gray,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("Positive payout during descent",
    "An 8.00 kg mass descends on the right side of the drum, paying out 0.0100 m per positive motor radian. Positive speed and acceleration point down. The transmission carries cable power toward the rotor with 75% efficiency. Electromagnetic torque is unknown.",277,<>
    {arrow(138,80,102,80,inside,true,1.5)}
    {arrow(213,80,189,80,inside,true,1.5)}
    {label(120,25,'Shaft power',inside)}
    {rect(16,42,85,77)}
    {label(58,87,'Motor')}
    {rect(130,50,58,61,paper)}
    {label(159,86,'75%')}
    {hub(262,80.5,48)}
    {path('M262 32.5A48 48 0 0 1 310 80.5V168',2.45)}
    {path('M245 19A64 64 0 0 1 325 74',1.9,motion,'none','6 4')}
    {path('M320 64L325 74L328 63',1.7,motion)}
    {label(343,47,'+',motion)}
    {rect(260,168,100,56,wash)}
    {label(310,201,'8.00 kg')}
    {arrow(386,143,386,223,motion,true,1.7)}
    {label(239,161,'0.400 m/s',motion,'end')}
    {label(239,189,'0.500 m/s²',motion,'end')}
    {label(205,256,'Payout 0.0100 m per motor radian',gray,'middle',15)}
  </>),
  'problem-4':drawing("Three intervals in the current duty",
    "During each six-second cycle current is positive 4 A for one second, negative 2 A for two and zero for three. The time widths show each duration at the same scale. No squared values are shown.",246,<>
    {path('M56 27V188 M56 122H400',1.3,gray)}
    {path('M56 42H112V162H224V122H392',2.4,inside)}
    {path('M112 165V184 M224 165V184 M392 127V184',1,gray,'none','4 3')}
    {[0,1,3,6].map(v=><g key={v}>{label(56+56*v,205,String(v))}</g>)}
    {label(39,47,'+4',inside,'end')}{label(39,127,'0',gray,'end')}{label(39,167,'−2',inside,'end')}
    {label(27,22,'A',gray)}
    {label(210,234,'Time in one cycle, s',gray)}
  </>),
  'assignment':drawing("One belt path and three candidate ratios",
    "A motor drives the 20 mm radius pulley through a selectable reduction. A 5 kg carriage attached to the upper span travels and accelerates right against 20 N of drag. The second pulley returns the belt. Drive dimensions outside the pulley are schematic.",243,<>
    {hub(75,118,36)}{hub(346,118,36)}
    {path('M75 82H346A36 36 0 0 1 346 154H75A36 36 0 0 1 75 82',2.2)}
    {rect(145,39,121,43,wash)}
    {label(205,67,'5 kg')}
    {arrow(144,60,65,60)}
    {label(106,45,'20 N',red)}
    {arrow(266,60,381,60,motion,true)}
    {label(326,23,'0.40 m/s',motion)}{label(326,45,'2 m/s²',motion)}
    {path('M75 118L100.46 143.46L133 166H183',1.15,gray)}
    {path('M92 140L100.46 143.46L97 135Z',1,gray,gray)}
    {label(195,172,'20 mm',gray,'start')}
    {label(75,192,'Drive')}
    {label(317,192,'Idler')}
    {label(215,227,'Motor turns per pulley turn · 2, 4 or 8',gray,'middle',14)}
  </>),
} satisfies Figures
