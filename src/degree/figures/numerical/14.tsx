import {drawing, ink, paper, wash, red, gray, path, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-3': drawing("Cost contours at equal coordinate scales",
    "The dimensionless cost is x² + 10y². Three constant-cost ellipses share the origin. Both axes use the same drawing scale. The marked starting point is (1, 1). No step direction or trial is shown.", 221, <>
    {arrow(26,114,396,114,gray,true,1.35)}
    {arrow(208,199,208,26,gray,true,1.35)}
    {[1,4,11].map(q=><g key={q}>
     {path('M'+(208+48*Math.sqrt(q))+' 114a'+48*Math.sqrt(q)+' '+48*Math.sqrt(q/10)+' 0 1 1 0 -.001Z',1.5,ink)}
    </g>)}
    {path('M208 66H256V114',1,gray,'none','4 3')}
    {circle(256,66,4.5,red,red)}
    {label(257,45,'(1, 1)',red)}
    {label(188,36,'y',gray)}{label(390,137,'x',gray)}
    {label(307,199,'J = x² + 10y²')}
  </>),
  'assignment': drawing("Ends and side of a closed cylinder",
    "A thin closed cylinder must hold 400π cm³. Height h ranges from 10 to 20 cm. Each end costs 1.6 units per square centimeter. The curved wall costs 1 per square centimeter. The pictured radius r is a variable, with no selection shown.", 252, <>
    {path('M88 67V180A79 24 0 0 0 246 180V67Z',1.7,ink,wash)}
    {path('M88 67A79 24 0 1 0 246 67A79 24 0 1 0 88 67Z',1.8,red,paper)}
    {path('M88 180A79 24 0 0 0 246 180',1.9,red)}
    {path('M88 180A79 24 0 0 1 246 180',1.2,red,'none','5 5')}
    {axis(167,26,167,212)}
    {arrow(167,67,246,67,ink,true,1.3)}
    {label(206,61,'r')}
    {path('M82 67H54M82 180H54M59 67V180',1,gray)}
    {path('M59 67l-3 9h6ZM59 180l-3 -9h6Z',1,gray,gray)}
    {label(50,128.5,'h',ink,'end',15)}
    {label(167,133,'400π cm³')}
    {path('M218 47L248 25H284M246 130H286M221 198L251 215H284',1.1,gray)}
    {label(333,32,'1.6 /cm²',red)}{label(333,136,'1 /cm²')}{label(333,221,'1.6 /cm²',red)}
    {label(147,239,'10 ≤ h ≤ 20 cm')}{label(27,29,'NTS',gray)}
  </>),
} satisfies Figures
