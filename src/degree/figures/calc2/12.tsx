import {axis,arrow,drawing,green,paper,ink,gray,red,circle,label,path,type Figures} from '../Ink'
import {guide} from '../Plane'

export const model={edition:'f777a3945cc8', ...drawing('Two readings on separate scales',
  'The first scale centers on the reported partial sum p with uncertainty a on either side. The second centers on the measured correction magnitude b with uncertainty d on either side. The next correction has negative sign. The spans are schematic.',202,<>
  {[0,1].map(i=><g key={i} transform={`translate(0 ${i*94})`}>
    {label(210,25,i?'correction magnitude':'partial sum')}
    {arrow(32,54,391,54,ink,true,1.3)}
    {path('M102 44V64M318 44V64M102 54H318',2.4,i?green:red)}
    {circle(210,54,4,ink)}
    {label(210,81,i?'b':'p')}
    {label(102,81,i?'b − d':'p − a')}{label(318,81,i?'b + d':'p + a')}
  </g>)}
</>)}

export default {
  assignment:drawing('Retained terms and omitted terms',
    'An index line begins at term 1. A cut after N separates the retained signed terms from the tail. Each retained term has a separate error allowance of 0.0001 N in either direction. No error signs are prescribed.',221,<>
    {path('M39 96H388',1.4)}
    {[49,109,193,275,351].map((x,i)=><g key={i}>
      {circle(x,96,4.2,i<3?ink:paper)}
      {label(x,125,['1','2','N','N + 1','N + 2'][i])}
    </g>)}
    {label(151,95,'…')}{label(383,95,'…')}
    {axis(233,24,233,151)}
    {label(116,34,'retained')}{label(316,34,'omitted')}
    {path('M49 56V66H193V56M275 56V66H380V56',1.3,gray)}
    {path('M49 139V154H193V139M121 154V165',1.4,red)}
    {label(121,187,'±0.0001 N per term',red)}
    {label(316,174,'exact tail')}{label(316,195,'unknown')}
  </>),
  'problem-5':drawing('Two sources of uncertainty',
    'The upper interval extends from 11.40 to 11.46 mm. A separate shorter interval, centered on its midpoint M and drawn to the same scale, shows possible reported values from M − 0.005 mm to M + 0.005 mm.',221,<>
      {label(55,28,'Possible exact sums (mm)',ink,'start')}
      {path('M55 61H365 M55 51V71 M365 51V71',2.5,green)}
      {label(55,93,'11.40',green)}{label(365,93,'11.46',green)}
      {guide('M210 48V103 M210 142V177')}
      {circle(210,61,4,paper,green)}
      {label(212,92,'M')}
      {label(55,131,'Possible reports (mm)',ink,'start')}
      {path('M184.17 161H235.83 M184.17 151V171 M235.83 151V171',2.5,red)}
      {path('M184.17 174L158 194H145 M235.83 174L262 194H275',1,gray)}
      {label(93,199,'M − 0.005',red)}{label(327,199,'M + 0.005',red)}
    </>)
} satisfies Figures
