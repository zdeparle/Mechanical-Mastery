import {drawing, ink, wash, red, gray, green, path, rect, circle, label, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two recorded crests and the offset",
    "The first recorded crest is 10.00 mm and a crest three full cycles later is 3.00 mm. The elapsed time is 0.60 s. A horizontal reference shows the 2.00 mm settled reading. No intermediate samples are implied.", 228, <>
    {arrow(88,190,397,190,gray,true,1.5)}{arrow(88,190,88,14,gray,true,1.5)}
    {path('M88 40H129V190M88 145H335V190',1.2,gray,'none','4 5')}
    {path('M88 160H388',1.8,green,'none','8 4')}
    {circle(129,40,4,red,red)}{circle(335,145,4,red,red)}
    {label(76,45,'10.00',red,'end')}{label(76,142,'3.00',red,'end')}
    {label(76,168,'2.00',green,'end')}{label(58,23,'mm',gray)}
    {label(129,216,'0')}{label(335,216,'0.60 s')}
    {label(243,45,'Three cycles')}
    {label(243,132,'Settled',green)}
    {path('M243 138V156',1.1,green)}
  </>),
  'example-3': drawing("A second damper in parallel",
    "The same guided platform is tested with a spring and the original viscous damper. The second test adds a 6.00 N·s/m damper between the same points. The mass stays fixed. Spring stiffness is to be checked.", 229, <>
    {hatch(50,30,14,163)}
    {coil(64,59,277,8,10)}
    {path('M64 111H165.59 M165.59 100v22 M155.59 96h34v30h-34 M189.59 111H277',1.9)}
    {path('M64 163H165.59 M165.59 152v22 M155.59 148h34v30h-34 M189.59 163H277',1.9,red)}
    {rect(277,34,74,156,wash,ink,4)}{label(314,117,'Mass')}
    {path('M258 34H391 M258 190H391',1.7)}
    {label(161,38,'Spring')}{label(168,90,'Original')}
    {label(170,213,'Add 6.00 N·s/m in test 2',red)}
    {path('M168 183V194',1.2,red)}
  </>),
} satisfies Figures
