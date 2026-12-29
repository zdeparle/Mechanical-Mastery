import {drawing,label,path,rect,circle,span,axis,arrow,hatch,coil,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Release from the right of equilibrium',
    'A 2 kg stage is joined to the fixed wall by a spring of 50 N/m and parallel viscous damper of 12 N·s/m. Its release position is 10 mm to the right of equilibrium with zero velocity. Offset is enlarged.',280,<>
    {hatch(33,76,14,153)}
    {coil(47,111,228,7,10)}
    {label(130,87,'50 N/m')}
    {path('M47 182H110M180 166H110V198H180',1.7)}
    {path('M148 169V195M148 182H228',2.5)}
    {label(132,153,'12 N·s/m')}
    {rect(228,88,97,121,wash,ink,4)}
    {label(277,154,'2 kg')}{label(277,183,'v = 0',motion)}
    {path('M47 210H385M47 216H385')}
    {axis(205,48,205,218)}
    {span(205,276.5,39,82,'10 mm')}
    {label(190,54,'x = 0',gray,'end')}
    {label(208,253,'Release offset enlarged',gray,'middle',15)}
  </>),
  'problem-4':drawing('Two possible origins for the spring',
    'The same spring is seen unloaded at left and supporting a resting mass at right. Its lower attachment moves down by 20 mm between those positions. The displacement coordinate is measured from the loaded rest point.',280,<>
    {hatch(48,41,264,12)}
    <g transform="translate(100 0) rotate(90)">{coil(53,0,144,6,13)}</g>
    <g transform="translate(256 0) rotate(90)">{coil(53,0,193,6,13)}</g>
    {circle(100,144,4)}{rect(229,193,54,48,wash,ink,3)}
    {circle(256,193,4)}
    {label(100,26,'Unloaded')}{label(256,26,'At rest')}
    {path('M107 144H323M178 193H323',1,gray,'none','4 4')}
    {arrow(323,168,323,144,gray,false,1.15)}{arrow(323,169,323,193,gray,false,1.15)}
    {label(336,174,'20 mm',ink,'start')}
    {label(173,198,'x = 0',inside,'end')}
    {label(256,222,'m')}
  </>),
  assignment:drawing('Two successive positive peaks',
    'Only the two positive maxima are known. At zero seconds the displacement is 8 mm. At 0.50 s it is 4 mm. No curve joins the points. Small horizontal strokes indicate the two stationary tangents.',250,<>
    {path('M62 32V195H386')}
    {path('M62 115H314V195',1,gray,'none','4 5')}
    {path('M42 35H82M294 115H334',2,inside)}
    {circle(62,35,4.25,inside,inside)}{circle(314,115,4.25,inside,inside)}
    {label(100,41,'8 mm',inside,'start')}{label(314,97,'4 mm',inside)}
    {label(62,218,'0')}{label(314,218,'0.50')}
    {label(177,235,'Time (s)')}{label(44,200,'0',gray)}
  </>)
} satisfies Figures
