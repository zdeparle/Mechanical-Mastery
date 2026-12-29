import {drawing,label,path,rect,circle,span,arrow,paper,ink,gray,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('Four heights in plan',
    'At the lower left origin a rectangular patch has height zero. Heights at the lower right, upper left and upper right are 0.03, 0.02 and 0.05 mm. The rectangle measures 60 by 40 mm. Height labels are readings perpendicular to the page.',291,<>
    {rect(118,60,240,160,paper,ink)}
    {[[118,220,'0'],[358,220,'0.03'],[118,60,'0.02'],[358,60,'0.05']].map(([x,y,n])=><g key={n}>
      {circle(+x,+y,4,red,red)}
      {label(+x+(x===118?32:-32),+y+(y===60?29:-20),String(n),red)}
    </g>)}
    {span(118,358,267,230,'60 mm')}
    {path('M111 60H65M111 220H65M73 60V220M69 70L73 60L77 70M69 210L73 220L77 210',1,gray)}
    <g transform="translate(73 140) rotate(-90)">{label(0,5,'40 mm')}</g>
    {label(233,31,'Heights in mm',red)}
    {label(104,239,'O')}
    {arrow(174,160,251,160,gray,true,1.25)}
    {arrow(174,160,174,112,gray,true,1.25)}
    {label(267,165,'x',gray)}{label(158,115,'y',gray)}
  </>),
  'example-2':drawing('Heights before any line is removed',
    'Three equally spaced stations have heights 6, 25 and 14 micrometers. Each height is measured vertically from the same baseline. No fitting line or residual range appears.',227,<>
    {path('M40 177H382',1.7)}
    {[[80,6],[210,25],[340,14]].map(([x,z])=><g key={x}>
      {path('M'+x+' 177V'+(177-5*z),1.25,gray,'none','4 3')}
      {circle(x,177-5*z,5,red,red)}
      {label(x,158-5*z,z+' μm',red)}
    </g>)}
    {label(210,209,'Equal spacing',gray)}
  </>)
} satisfies Figures
