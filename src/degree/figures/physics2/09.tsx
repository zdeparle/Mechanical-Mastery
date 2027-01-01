import {rise} from '../Plane'
import {green,span,drawing,label,path,rect,circle,arrow,coil,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

function field(x:number,y:number,toward=true){
  return <g key={x+','+y} transform={'translate('+x+' '+y+')'}>
    {circle(0,0,8,paper,inside,1.3)}
    {toward?circle(0,0,2,inside,inside,1):path('M-3.5 -3.5L3.5 3.5M3.5 -3.5L-3.5 3.5',1.45,inside)}
  </g>
}

export const model={edition:'fd860528457a', ...drawing('Conducting bar entering the test interval',
  'In plan, the bar bridges rails L apart and enters with speed u. The dashed bar position is distance d to the right. Resistor R closes the circuit. Dots illustrate a perpendicular field B out of the page, one possible orientation. Extra series resistance r is distributed.',221,<>
  {path('M43 52V42H393M43 158V172H393',2.4)}
  <g transform="translate(43 105) rotate(90)">{coil(-53,0,53,5,8)}</g>
  {label(19,111,'R')}
  {[88,183,238,341].map(x=><g key={x}>{field(x,77)}{field(x,135)}</g>)}
  {rect(125,35,14,144,wash,ink,3)}
  {path('M286 35H300V179H286Z',1.5,gray,'none','6 4')}
  {arrow(143,106,220,106,motion)}{label(178,96,'u',motion)}
  {rise(372,42,172,350,'L')}
  {span(132,293,205,181,'d')}
  {label(194,24,'B out of page',inside)}
</>)}

export default {
  assignment:drawing('Pickup winding and recorder input',
    'The pickup moves at 0.40 m/s. An ideal generated voltage acts in series with a winding resistance of 25 Ω. The recorder connects across the output terminals. Its input resistance is either 75 Ω or 975 Ω.',216,<>
    {circle(87,109,23)}
    {path('M87 86V53H131M223 53H307V68M87 132V163H307V150',1.9)}
    {coil(131,53,223,5,8)}{label(177,31,'25 Ω')}
    {path('M82 100h10M87 95v10M82 118h10',1.6)}
    <g transform="translate(307 109) rotate(90)">{coil(-41,0,41,5,8)}</g>
    {path('M254 21H399V188H254Z',1.4,green,'none','6 5')}
    {label(322,41,'recorder',green)}{label(358,105,'75 Ω')}{label(358,126,'or 975 Ω')}
    {circle(254,53,3.5,ink)}{circle(254,163,3.5,ink)}
    {arrow(22,109,56,109,motion)}{label(90,192,'0.40 m/s',motion)}
  </>),
  'example-2':drawing('Moving conductor on two rails',
    'Top view. An upright 0.20 m conductor slides to the right at 3 m/s between horizontal rails. A 2 Ω resistor closes the left end. Dotted circles show the 0.50 T field along +z, out of the page. The top and bottom terminals are unmarked.',266,<>
    {label(210,26,'B = 0.50 T out of page',inside)}
    <g transform="translate(80 144) rotate(90)">{coil(-55,0,55,4,9)}</g>
    {label(55,150,'2 Ω',ink,'end')}
    {path('M80 89V61H395M80 199V227H395',3)}
    {rect(254,52,16,184,wash,ink,3)}
    {circle(262,61,3,ink)}{circle(262,227,3,ink)}
    {[125,185,223,318,374].map(x=><g key={x}>{field(x,92)}{field(x,195)}</g>)}
    {label(179,150,'0.20 m')}
    {path('M109 67V221M106 76L109 67L112 76M106 212L109 221L112 212',1,gray)}
    {arrow(278,145,389,145,motion)}
    {label(334,129,'3 m/s',motion)}
    {label(335,171,'+x',gray)}
    {label(262,256,'Bar')}
  </>),
  'problem-2':drawing('One loop straddles a field boundary',
    'A rectangular loop moves right at speed v across a vertical boundary. Equal areas lie in two opposite fields, out of the page on the left and into it on the right. Both vertical sides have height h. No induced current is drawn.',263,<>
    {path('M210 17V240',1.3,gray,'none','8 4 2 4')}
    {label(119,27,'B out',inside)}{label(302,27,'B in',inside)}
    {arrow(148,53,268,53,motion)}
    {label(286,58,'v',motion)}
    {[51,124,179,241,296,369].map(x=><g key={x}>{[103,153,203].map(y=>field(x,y,x<210))}</g>)}
    {path('M85 80H335V226H85Z',3,ink)}
    {path('M350 80H403M350 226H403M398 80V226M395 90L398 80L401 90M395 216L398 226L401 216',1,gray)}
    {label(398,158,'h')}
    {label(210,253,'Boundary',gray)}
  </>)
} satisfies Figures
