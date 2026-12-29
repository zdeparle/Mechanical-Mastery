import {drawing,label,path,circle,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Shaft direction and handle offset',
    'Axonometric view. From O on the shaft, a handle extends to H at (0.30, −0.10, 0.20) m. The positive axis points along (0, 3, 4). The applied force begins at H and points along (20, 80, −10) N.',286,<>
    {path('M137.235 232.5L329.493 47.5',9,gray)}
    {path('M137.235 232.5L329.493 47.5',5,paper)}
    {arrow(220.373,152.5,355.472,22.5,inside,true,1.8)}
    {label(300,24,'+ axis',inside,'end')}
    {path('M220.373 152.5L64.488 107.5',7,ink)}
    {path('M220.373 152.5L64.488 107.5',3,wash)}
    {circle(220.373,152.5,7)}{circle(64.488,107.5,5)}
    {label(239,166,'O')}{label(47,91,'H')}
    {arrow(64.488,107.5,126.842,179.5,red)}
    {label(82,179,'F',red)}
    <g transform="translate(344 203)">
      {arrow(0,0,0,-60,gray,true,1.2)}{arrow(0,0,-45,25.981,gray,true,1.2)}{arrow(0,0,45,25.981,gray,true,1.2)}
      {label(-20,-53,'z',gray)}{label(-55,42,'x',gray)}{label(55,42,'y',gray)}
    </g>
    {label(153,270,'F = (20, 80, −10) N',red)}
  </>),
  'problem-1':drawing('Two edges in the xy-plane',
    'Plan of the triangle in millimeters. From O, the first edge ends at A = (3, 0) and the second at B = (1, 4). Positive y is up. Both edges have zero z component.',273,<>
    {arrow(95,221,337,221,gray,true,1.2)}
    {arrow(95,221,95,19,gray,true,1.2)}
    {path('M95 221L233 221L141 37Z',1.5,ink,wash)}
    {arrow(95,221,233,221,inside)}{arrow(95,221,141,37,inside)}
    {label(79,241,'O')}{label(216,249,'A (3, 0)')}{label(162,41,'B (1, 4)',ink,'start')}
    {label(66,27,'y',gray)}{label(354,226,'x',gray)}
  </>),
  'problem-4':drawing('Ray in the plane y = 1 m',
    'An elevation in the xz-plane. The ray leaves x = 1 m, z = 5 m. A short arrow shows its direction ratio of two along x for minus one along z. The target is the horizontal line z = 2 m. No hit point is marked.',289,<>
    {arrow(53,252,393,252,gray,true,1.25)}{arrow(53,252,53,26,gray,true,1.25)}
    {path('M53 168H393',2.3,inside)}
    {label(371,151,'z = 2 m',inside,'end')}
    {path('M53 42H95V252',1,gray,'none','4 4')}
    {circle(95,42,4,ink)}
    {arrow(95,42,179,84,motion)}
    {label(195,83,'(2, −1)',motion,'start')}
    {label(34,47,'5')}{label(95,276,'1')}
    {label(105,25,'Start',ink,'start')}
    {label(392,277,'x',gray)}{label(74,25,'z',gray)}
  </>)
} satisfies Figures
