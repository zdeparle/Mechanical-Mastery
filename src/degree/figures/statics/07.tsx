import {drawing,label,path,circle,span,axis,arrow,support,ink,gray,red,green,inside,wash,type Figures} from '../Ink'

const roof=<>
  {path('M83 234L209 66L335 234Z',3,ink)}
  {support(83,234)}{support(335,234,true)}
  {circle(209,66,5)}{arrow(209,14,209,60)}
  {label(225,34,'10 kN',red,'start')}
  {path('M71 234H39M181 66H39M49 66V234M45 75L49 66L53 75M45 225L49 234L53 225',1,gray)}
  {label(49,154,'4 m')}
</>

export default {
  'example-3':drawing('A cable across a pin-jointed frame',
    'A pin at A and a roller at B support a rectangular frame 4 m wide and 3 m high. D is above A, C above B. Cable AC runs up to the right. Loads of 3 kN act down at C and D. Positive P acts to the right at D.',279,<>
    {path('M108 207V66H296V207Z',8,ink)}
    {path('M108 207V66H296V207Z',5,wash)}
    {path('M108 207L296 66',2.4,green)}
    {path('M193 143l12 20h5',1,gray)}
    {label(216,168,'Cable AC',green,'start',15)}
    {support(108,207)}{support(296,207,true)}
    {circle(108,66,4)}{circle(296,66,4)}
    {arrow(108,12,108,57)}{arrow(296,12,296,57)}
    {label(122,26,'3 kN',red,'start')}{label(310,26,'3 kN',red,'start')}
    {arrow(27,66,98,66)}{label(58,53,'+P',red)}
    {label(90,90,'D')}{label(314,64,'C')}
    {label(86,212,'A')}{label(318,212,'B')}
    {span(108,296,264,244,'4 m')}
    {path('M330 66H374 M330 207H374 M368 66V207',1,gray)}
    {path('M365.5 74L368 66L370.5 74Z M365.5 199L368 207L370.5 199Z',1,gray,gray)}
    {label(368,142,'3 m')}
  </>),
  'example-1':drawing('Pinned roof truss',
    'The two rafters meet four meters above the midpoint of a six-meter horizontal tie. The left end is pinned and the right sits on a roller. A downward 10 kN load acts at the peak.',319,<>
    {roof}
    {axis(209,86,209,250)}
    {span(83,335,301,273,'6 m')}
  </>),
  'example-2':drawing('A new joint at midspan',
    'The 10 kN peak load remains. A vertical member connects the peak to a new pin at the tie midpoint, dividing the tie into two collinear members. The second case adds a 2 kN load at that pin.',375,<>
    {roof}
    {path('M209 72V229',2.8)}
    {circle(209,234,5)}
    {span(83,335,357,274,'6 m')}
    {arrow(209,240,209,307)}
    {label(224,301,'2 kN added',red,'start')}
    {label(224,322,'in case 2',red,'start',15)}
  </>),
  'problem-3':drawing('Lines of action at a truss cut',
    'The right side remains. Two cut members follow lines meeting at P. A horizontal upper chord crosses the cut two meters above P. An upward 9.00 kN support force acts four meters to the right of P. Other geometry is schematic.',293,<>
    {path('M139 33L158 195',1.6,inside,'none','9 4 2 4')}
    {path('M143 64H245L331 188H157M151 136L245 64',3)}
    {path('M151 188H83L151 136',1,gray,'none','5 4')}
    {path('M83 224V250',1,gray)}
    {circle(245,64,5)}{circle(331,188,5)}{circle(83,188,3,ink)}
    {label(84,212,'P')}
    {label(126,24,'Cut',inside)}{label(275,43,'Upper chord')}
    {arrow(331,245,331,194,green,true)}
    {label(344,228,'9 kN',green,'start')}
    {path('M36 64H129M36 188H78M43 64V188M38 75L43 64L48 75M38 177L43 188L48 177',1,gray)}
    {label(43,131,'2 m')}
    {span(83,331,272,250,'4 m')}
  </>)
} satisfies Figures
