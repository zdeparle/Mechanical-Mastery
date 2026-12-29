import {drawing,label,path,hatch,rect,circle,span,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Section near the free end',
    'The cantilever is fixed on the left. The cut is 1.50 m left of a free tip carrying 2.00 kN downward. A downward distributed load of 0.600 kN per meter acts along the beam. The length to the left of the cut is schematic.',226,<>
    {hatch(27,84,20,86)}
    {rect(47,117,324,16)}
    {path('M47 75H371',1.5,red)}
    {Array.from({length:11},(_,i)=><g key={i}>{arrow(55+28*i,76,55+28*i,116,red,false,1.5)}</g>)}
    {arrow(371,34,371,116)}{label(360,22,'2.00 kN',red)}
    {label(118,54,'0.600 kN/m',red)}
    {path('M174 87V167',2,inside,'none','11 4 2 4')}
    {label(158,163,'Cut',inside,'end')}
    {span(174,371,208,146,'1.50 m')}
    {label(98,197,'NTS',gray)}
  </>),
  'example-2':drawing('Offset pull at the tab',
    'A rigid tab rises from the end of a horizontal rod. A 400 N force acts rightward on the tab, 60 mm above the rod axis. The cut is on the rod immediately before the tab.',213,<>
    {path('M39 141H238V56Q238 42 252 42Q266 42 266 56V161H39',1.8,ink,wash)}
    {path('M39 141l4 6-9 6 5 8',1.7)}
    {axis(20,151,385,151)}{circle(252,55,5)}
    {arrow(258,55,386,55)}{label(321,37,'400 N',red)}
    {path('M213 119V183',2,inside,'none','11 4 2 4')}
    {label(200,185,'Cut',inside,'end')}
    {path('M283 62V151M279 70L283 61L287 70M279 141L283 151L287 141',1,gray)}
    {label(300,113,'60 mm',ink,'start')}
    {path('M130 124H136L163 151',1,gray)}
    {label(50,128,'Rod axis',gray,'start')}
  </>)
} satisfies Figures
