import {drawing,arrow,circle,label,path,green,ink,motion,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Moving negative charge",
    "A negative charge moves right along positive x. Dots show a magnetic field directed out of the page along positive z. The x and y axes use the usual right-handed orientation.",206,<>
    {[136,213,290,367].map(x=><g key={x}>
      {[34,149].map(y=><g key={y}>{circle(x,y,9,paper,green)}{circle(x,y,2.8,green,green)}</g>)}
    </g>)}
    {arrow(54,133,54,43,ink,true,1.5)}{arrow(54,133,103,133,ink,true,1.5)}
    {label(54,29,'y')}{label(94,157,'+x')}
    {circle(150,92,13,paper,red)}{path('M143 92H157',2,red)}
    {arrow(167,92,331,92,motion,true)}{label(220,76,'negative charge',red)}
    {label(256,193,'field +z out of page',green)}
  </>),
  b:drawing("Charge in a field along z",
    "In the xy view the positive charge moves up and to the right. The magnetic field of 0.50 T points out of the page along z.",231,<>
    {arrow(75,177,372,177,ink,true,1.3)}{arrow(75,177,75,22,ink,true,1.3)}
    {label(387,184,'x')}{label(57,31,'y')}
    {circle(146,158,11,paper,red)}{path('M140 158H152 M146 152V164',1.5,red)}
    {arrow(155,146,233,42,motion,true)}
    {label(204,62,'(3, 4, 0) m/s',motion,'end')}{label(166,163,'+6 μC',red,'start')}
    {circle(304,120,13,paper,green)}{circle(304,120,3.5,green,green)}{label(304,92,'+z out',green)}
    {label(233,214,'B = (0, 0, 0.50) T',green)}
  </>)
} satisfies PairDrawings
