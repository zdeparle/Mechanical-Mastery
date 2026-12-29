import {drawing,circle,label,path,gray,inside,red,type Figures} from '../Ink'

export default {
  'example-1':drawing("A reading between bracketing zero checks",
    "A 40 minute block starts with a 0.100 N zero and ends with a 0.160 N zero. A vertical guide at 10 minutes marks the time of the gross reading. The straight line illustrates the assumed linear drift.",221,<>
    {path('M77 34V156H403',1.3,gray)}
    {path('M77 128L381 50',2,inside)}
    {path('M77 50H381V156 M153 32V156',1,gray,'none','4 4')}
    {circle(77,128,4,inside,inside)}{circle(381,50,4,inside,inside)}
    {label(66,133,'0.100',inside,'end')}{label(66,55,'0.160',inside,'end')}
    {label(77,21,'Zero, N',gray,'end')}
    {label(166,35,'Gross 0.735 N',red,'start')}
    {[0,10,40].map(v=><g key={v}>{label(77+7.6*v,178,String(v))}</g>)}
    {label(210,208,'Elapsed time, min',gray,'middle',15)}
  </>),
} satisfies Figures
