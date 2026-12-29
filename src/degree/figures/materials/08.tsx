import {drawing,label,path,circle,span,arrow,hatch,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Gauge length inside the crossheads',
    'Sideways sketch of a tensile test. The marked 50.0 mm gauge lies inside the two grips. End movement is measured across the entire assembly. The gauge extension is not shown. Pull is 8.00 kN.',269,<>
    {path('M63 101H113Q128 101 128 114T145 127H275Q292 127 292 114T307 101H357V167H307Q292 167 292 154T275 141H145Q128 141 128 154T113 167H63Z',1.7,ink,wash)}
    {hatch(54,88,48,92)}{hatch(318,88,48,92)}
    {path('M160 120V148M260 120V148',2.4,inside)}
    {span(160,260,82,115,'50.0 mm')}
    {span(78,342,38,80,'Crossheads')}
    {arrow(54,134,12,134,red)}{arrow(366,134,408,134,red)}
    {label(332,207,'8.00 kN',red)}
    {path('M160 148V170H260V148',1.05,inside)}
    {label(210,195,'Gauge',inside)}
    {label(210,241,'Schematic · NTS',gray)}
  </>),
  'example-3':drawing('Measured segment and specified offset',
    'The horizontal axis is engineering strain in percent. The measured segment runs from 0.30% at 300 MPa to 0.40% at 350 MPa. The comparison line must begin at 0.20% strain and zero stress. Its slope and intersection are left open.',292,<>
    {path('M73 28V218H386',1.6)}
    {path('M73 68H292V218M73 43H365V218',1,gray,'none','5 4')}
    {path('M292 68L365 43',2.3,inside)}
    {circle(292,68,4,inside,inside)}{circle(365,43,4,inside,inside)}
    {circle(219,218,4,paper,red,2)}
    {label(50,73,'300')}{label(50,48,'350')}{label(50,223,'0')}
    {label(76,20,'MPa')}
    {label(73,242,'0')}{label(219,242,'0.20',red)}{label(292,242,'0.30')}{label(365,242,'0.40')}
    {label(219,190,'Offset',red)}
    {label(220,273,'Engineering strain (%)')}
  </>)
} satisfies Figures
