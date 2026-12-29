import {drawing,green,paper,ink,gray,red,circle,label,path,type Figures} from '../Ink'
import {guide} from '../Plane'

export default {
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
