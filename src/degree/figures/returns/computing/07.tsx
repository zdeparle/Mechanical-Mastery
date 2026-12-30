import {drawing,axis,circle,label,path,span,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Unrecorded interval in a torque log",
    "The stated lower and upper torque bounds cover a 40 ms gap. The log supplies one combined impulse for everything outside that gap.",217,<>
    {path('M119 48H321 M119 160H321',1.8,red)}
    {path('M119 48V160 M321 48V160',1,gray,'none','4 5')}
    {axis(106,120,338,120)}{label(94,126,'0',ink,'end')}
    {label(104,54,'+9 N·m',red,'end')}{label(104,166,'−5 N·m',red,'end')}
    {span(119,321,28,43,'40 ms gap')}
    {label(219,92,'torque unknown')}
    {label(219,204,'outside gap, +0.72 N·m·s')}
  </>),
  b:drawing("Readings on each side of a power gap",
    "Two isolated readings of 4 W are 2 s apart. The horizontal lines are the stated power limits during the gap. No trace joins the points.",213,<>
    {path('M104 37H351 M104 157H351',1.7,gray,'none','5 4')}
    {label(92,43,'10 W',ink,'end')}{label(92,163,'0 W',ink,'end')}
    {circle(104,109,5,red,red)}{circle(351,109,5,red,red)}
    {label(90,115,'4 W',red,'end')}{label(365,115,'4 W',red,'start')}
    {span(104,351,196,165,'2 s gap')}
  </>)
} satisfies PairDrawings
