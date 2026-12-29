import {drawing,label,path,rect,circle,span,axis,arrow,hatch,hub,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('One turn of a square thread',
    'A thread at the mean radius of 10 mm is shown unwrapped as a straight incline over one circumference. The rise per revolution is 4 mm. The 8 kN axial load is shown separately on the end view.',254,<>
    {circle(108,79,51,wash)}{circle(108,79,37)}
    {circle(108,79,44,'none',gray,1)}
    {axis(44,79,172,79)}{axis(108,15,108,143)}
    {path('M108 79L139.11 47.89L175 28H201',1.3,gray)}
    {circle(139.11,47.89,2.5,ink)}
    {label(211,33,'r = 10 mm',ink,'start')}
    {circle(108,79,8)}{path('M103 74L113 84M113 74L103 84',1.8,red)}
    {label(207,85,'8 kN into page',red,'start')}
    {label(207,115,'μ = 0.150',ink,'start')}
    {path('M33 190L347 170V190Z',1.8,ink,wash)}
    {path('M355 170H387M355 190H387M377 141V169M373 159L377 169L381 159M377 217V191M373 201L377 191L381 201',1,gray)}
    {label(377,130,'4 mm')}
    {span(33,347,237,198,'One circumference')}
  </>),
  'example-3':drawing('A line around two fixed posts',
    'Starting at the 100 N end the line runs left, wraps 180 degrees round A and passes to the right through a gauge reading 140 N. It wraps 90 degrees round B and leaves downward at 240 N. Friction coefficients are 0.20 at A and 0.30 at B.',291,<>
    {hub(81,102,43)}{hub(306,192,43)}
    {path('M233 57H81A45 45 0 0 0 81 147H306A45 45 0 0 1 351 192V235',2.7)}
    {arrow(233,57,312,57)}{label(270,39,'100 N',red)}
    {arrow(351,232,351,279)}{label(338,268,'240 N',red,'end')}
    {rect(156,132,78,30,paper,ink,5)}{label(195,153,'140 N')}
    {label(81,181,'A · 180°')}{label(81,204,'μ = 0.20',gray)}
    {label(307,98,'B · 90°')}{label(307,120,'μ = 0.30',gray)}
  </>),
  'problem-1':drawing('Wedge under a guided load',
    'A weightless wedge rests on a frictionless horizontal base. Its top slopes down one unit for five to the right. A vertical slider carries 600 N downward and rests on the wedge. A horizontal input pushes the wedge to the right.',250,<>
    {hatch(63,202,333,13)}
    {path('M82 202V123L382 183V202Z',2,ink,wash)}
    {path('M157 68H242V155L157 138Z',1.8,ink,paper)}
    {hatch(145,73,12,48)}{hatch(242,73,12,48)}
    {arrow(199.5,16,199.5,67)}{label(217,36,'600 N',red,'start')}
    {arrow(17,164,81,164)}{label(43,149,'P',red)}
    {path('M271 149H371V169Z',1.25,gray)}
    {label(321,138,'5')}{label(386,164,'1')}
    {label(232,238,'Frictionless contacts',gray,'middle',15)}
  </>)
} satisfies Figures
