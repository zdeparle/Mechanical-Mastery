import {drawing,label,path,rect,circle,arrow,coil,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

function field(x:number,y:number,toward=true){
  return <g key={x+','+y} transform={'translate('+x+' '+y+')'}>
    {circle(0,0,8,paper,inside,1.3)}
    {toward?circle(0,0,2,inside,inside,1):path('M-3.5 -3.5L3.5 3.5M3.5 -3.5L-3.5 3.5',1.45,inside)}
  </g>
}

export default {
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
