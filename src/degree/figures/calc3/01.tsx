import {drawing,label,path,circle,arrow,paper,ink,gray,red,motion,type Figures} from '../Ink'

export default {
  'example-1':drawing('Plan and elevation of the same cable',
    'Left, a top view looking down z. Right, a front view looking along +y. Lug A is at (0.2, −0.3, 0.1) m and anchor B at (0.5, 0.1, 1.3) m. The two views use one scale. The weightless cable is straight between A and B.',298,<>
    {label(105,25,'Plan (m)')}{label(310,25,'Elevation (m)')}
    {path('M208 13V278',1,gray)}
    {arrow(54,181,185,181,gray,true,1.3)}{arrow(54,252,54,82,gray,true,1.3)}
    {label(182,202,'x',gray)}{label(36,89,'y',gray)}
    {path('M54 229H86V181M54 165H134V181',1,gray,'none','4 4')}
    {path('M86 229L134 165',2.5)}
    {circle(86,229,4,paper,red,2)}{circle(134,165,4,ink,ink)}
    {label(102,240,'A',red)}{label(149,155,'B')}
    {label(48,234,'−0.3',ink,'end')}{label(43,170,'0.1',ink,'end')}
    {arrow(270,253,402,253,gray,true,1.3)}{arrow(270,253,270,37,gray,true,1.3)}
    {label(399,275,'x',gray)}{label(245,80,'z',gray)}
    {path('M270 237H302V253M270 45H350V253',1,gray,'none','4 4')}
    {path('M302 237L350 45',2.5)}
    {circle(302,237,4,paper,red,2)}{circle(350,45,4,ink,ink)}
    {label(290,221,'A',red)}{label(367,51,'B')}
    {label(302,276,'0.2')}{label(350,276,'0.5')}
    {label(245,242,'0.1')}{label(245,48,'1.3')}

  </>),
  'example-3':drawing('Travel along a single guide',
    'Axonometric view in millimeters. The commanded displacement from O is (5, 1, 1). The guide passes through O in direction (1, 2, 2) with both senses available. No closest point has been selected.',284,<>
    {arrow(94,159,94,70,gray,true,1.4)}{label(77,78,'z',gray)}
    {arrow(94,159,219,231.169,gray,true,1.4)}{label(235,247,'x',gray)}
    {arrow(94,159,219,86.831,gray,true,1.4)}{label(239,90,'y',gray)}
    {path('M31.646 219L228.068 30',5,ink)}
    {path('M31.646 219L228.068 30',1,paper,'none','5 3')}
    {label(245,35,'Guide (1, 2, 2)',ink,'start')}
    {arrow(94,159,312.238,201,motion)}
    {label(273,178,'(5, 1, 1) mm',motion)}
    {circle(94,159,4,ink,ink)}{label(75,150,'O')}
  </>)
} satisfies Figures
