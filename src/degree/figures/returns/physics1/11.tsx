import {drawing,circle,label,path,gray,green,ink,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two orbital heights above one planet",
    "The planet radius is 3000 km. The 1000 km and 6000 km heights are measured from the surface. Separate circular orbits are drawn to one scale.",241,<>
    {circle(128,120,105,paper,gray)}{circle(128,120,46.667,paper,green)}{circle(128,120,35,wash)}
    {circle(128,120,3,ink)}{path('M128 120H163L242 188H265',1,gray)}
    {path('M163 120V100 M174.667 120V100 M163 106H174.667L256 84H274',1,green)}
    {path('M163 120V139 M233 120V139 M163 132H248V141H264',1,ink)}
    {label(274,192,'R = 3000 km',ink,'start')}{label(282,89,'1000 km',green,'start')}{label(282,66,'2 h',green,'start')}
    {label(274,146,'6000 km',ink,'start')}
  </>)
} satisfies PairDrawings
