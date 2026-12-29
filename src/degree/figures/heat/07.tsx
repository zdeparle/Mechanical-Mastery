import {drawing, ink, wash, red, gray, motion, path, rect, label, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Temperature gradient at a warm wall",
    "Temperature increases to the right on the page. The outward normal coordinate y rises from the plate. The fluid temperature at the wall is 30 K above the stream and the tangent there has slope −24,000 K/m with respect to y. The profile away from the wall is illustrative.", 227, <>
    {hatch(44,171,326,13)}
    {arrow(64,171,64,17,gray,true,1.5)}{arrow(64,171,389,171,gray,true,1.5)}
    {label(46,28,'y',gray)}
    {path('M133 23V169',1.1,gray,'none','6 4')}
    {path('M315 171C179 119 133 93 133 31',2.2,red)}
    {path('M163 112.882L315 171',1.6,ink,'none','6 4')}
    {label(261,75,'−24,000 K/m')}{path('M262 86L238 141',1.1,gray)}
    {label(133,206,'Stream')}{label(307,206,'Wall')}{label(391,199,'T',gray)}
    {label(343,32,'NTS',gray)}
  </>),
  'assignment': drawing("Turn the plate without changing its area",
    "Two plan views of the same 0.60 m by 0.15 m exposed surface under a 5 m/s stream. The long dimension lies along the flow on the left. On the right the short dimension lies along the flow. Each face is 35 K above the stream.", 233, <>
    {rect(77,83,160,40,wash,ink)}{rect(340,24,40,160,wash,ink)}
    {path('M77 83V123M340 24V184',2.7,red)}
    {span(77,237,65,79,'0.60 m')}{span(340,380,213,187,'0.15 m')}
    {[92,114].map(y=><g key={y}>{arrow(19,y,65,y,motion)}</g>)}
    {[47,103,159].map(y=><g key={y}>{arrow(282,y,328,y,motion)}</g>)}
    {label(156,149,'0.15 m wide')}{label(148,195,'Both at 5 m/s',motion)}
  </>),
} satisfies Figures
