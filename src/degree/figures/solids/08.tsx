import {drawing,label,path,rect,circle,span,axis,arrow,hatch,support,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('A change in flexural rigidity',
    'One cantilever is clamped on the left. Its two uninterrupted half-meter segments have flexural rigidities of 40000 and 10000 N·m² in order. The free end carries 200 N down. Section depths are illustrative.',216,<>
    {hatch(42,55,16,105)}
    {rect(58,92,156,26,wash,ink)}
    {rect(214,92,156,26,paper,ink)}
    {axis(65,105,390,105)}
    {arrow(370,27,370,91)}
    {label(353,29,'200 N',red,'end')}
    {label(134,77,'40000')}{label(289,77,'10000')}
    {label(142,32,'EI in N·m²',gray)}
    {span(58,214,167,125,'0.5 m')}{span(214,370,167,125,'0.5 m')}
    {label(210,200,'Continuous at the joint',gray)}
  </>),
  'example-3':drawing('Heated rail with a quarter-span gauge',
    'The top is 10 K warmer than the bottom throughout a 2.00 m rail. The simple supports are level. The downward point force acts at the center and the gauge is at one quarter of the span from the left. The 50 mm depth is enlarged.',253,<>
    {rect(42,93,336,39,wash,ink)}
    {path('M43 94H377',2.3,red)}
    {axis(38,112.5,382,112.5)}
    {support(48,113)}{support(372,113,true)}
    {arrow(210,27,210,91)}{label(224,43,'P',red,'start')}
    {label(93,73,'Top +10 K',red)}
    {label(323,74,'Depth enlarged',gray,'middle',15)}
    {path('M129 133V157L117 171V184M129 157L141 171V184',1.6,inside)}
    {circle(129,135,2.5,inside,inside)}
    {path('M110 184H148',2,inside)}
    {label(162,181,'Gauge',inside,'start')}
    {span(48,372,232,158,'2.00 m')}
  </>),
  'problem-4':drawing('Two distance coordinates on one beam',
    'A two-meter beam has a point load 0.50 m from the left pin. At one arbitrary station x runs from the left and r runs from the right. No deflection curve is shown.',289,<>
    {rect(40,109,340,16,wash,ink,2)}
    {support(48,117)}{support(372,117,true)}
    {arrow(129,19,129,108)}{label(144,35,'P',red,'start')}
    {span(48,129,91,102,'0.50 m')}
    {path('M256 62V212',1.7,inside,'none','7 4 2 4')}
    {label(253,46,'Trial station',inside)}
    {span(48,256,192,159,'x')}{span(256,372,192,159,'r')}
    {span(48,372,256,203,'2 m')}
  </>)
} satisfies Figures
