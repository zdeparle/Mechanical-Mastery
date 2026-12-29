import {drawing,arrow,circle,label,path,rect,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Friction in series with a terminal",
    "At 20 L/s line friction takes 120 kPa and the downstream terminal needs a fixed 40 kPa. The two requirements occur in series at the same flow. The second test requests 10 L/s.",213,<>
    {path('M18 95H48 M114 95H254 M339 95H400',1.7)}
    {circle(81,95,33)}{path('M59 71L114 95L59 119Z',1.6)}
    {rect(254,66,85,58,wash)}
    {path('M264 86L279 104L296 86L313 104L329 86',1.8,inside)}
    {arrow(130,95,247,95,ink,true,1.6)}
    {arrow(347,95,400,95,ink,true,1.6)}
    {label(81,48,'Pump')}{label(81,149,'η = 0.70',inside)}
    {label(188,52,'Lines')}{label(188,78,'120 kPa',inside)}
    {label(298,48,'Terminal')}{label(298,149,'Fixed 40 kPa',inside)}
    {label(210,193,'Reference flow 20 L/s',gray)}
  </>),
  'problem-4':drawing("The two legs of a filled building circuit",
    "A pump circulates nearly constant-density water up a supply leg and down a return leg. A closed connection joins the two at the top. The lower return enters the same pump. No free surface is present.",258,<>
    {rect(138,23,146,210,paper,gray)}
    {[75,129,183].map(y=><g key={y}>{path(`M138 ${y}H284`,1,gray,'none','5 5')}</g>)}
    {path('M186 207H165V169 M165 90V49H257V90 M257 169V207H236',2)}
    {circle(211,207,25,wash)}
    {path('M186 207L227 188V226Z',1.5)}
    {arrow(165,169,165,90,motion,true,1.8)}
    {arrow(257,90,257,169,motion,true,1.8)}
    {label(64,120,'Supply',motion)}{label(340,120,'Return',motion)}
    {path('M162 49H108 M162 207H108 M115 49V207 M112 57L115 49L118 57 M112 199L115 207L118 199',1.1,gray)}
    {label(63,148,'Height',gray)}
    {label(329,212,'Pump')}{path('M239 207H299',1,gray)}
  </>),
} satisfies Figures
