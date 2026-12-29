import {drawing,label,path,circle,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two braking laws at the same speed',
    'Acceleration is plotted against positive carriage speed, not time. Both models give −2 m/s² at 4 m/s. The constant law is horizontal for v greater than zero. The drag law is a line through the origin. Hollow ends at the left show the forward-motion limits.',270,<>
    {path('M61 28V219M40 49H387',1.4)}
    {path('M139 49V205M373 49V205',1,gray,'none','3 5')}
    {path('M61 205H373',2.1,inside)}
    {path('M61 49L373 205',2.1,red)}
    {circle(61,205,4,paper,inside)}{circle(61,49,4,paper,red)}{circle(373,205,4,ink)}
    {label(41,54,'0',gray)}{label(39,210,'−2',gray)}
    {label(68,20,'a (m/s²)')}{label(139,37,'1')}{label(373,37,'4')}
    {label(261,34,'Speed (m/s)')}
    {label(241,111,'Drag',red)}
    {label(188,188,'Constant',inside)}
    {label(202,248,'Forward motion only',gray)}
  </>),
  'problem-3':drawing('Height above the drain',
    'An open vessel has an outlet at its bottom. The vertical coordinate h runs from the outlet level to the water surface, initially 0.36 m. The direction of flow is out of the vessel.',258,<>
    {path('M91 31V191H175V225M202 225V191H285V31',2.7)}
    {path('M93 59Q104 55 115 59T138 59T161 59T184 59T207 59T230 59T253 59T276 59H283V189H200V224H177V189H93Z',1,gray,wash)}
    {path('M288 59H326M286 191H326',1,gray)}
    {arrow(318,123,318,59,gray,false,1.15)}{arrow(318,124,318,191,gray,false,1.15)}
    {label(337,131,'h',ink,'start')}
    {label(188,119,'Initially')}{label(188,145,'0.36 m',inside)}
    {arrow(188.5,183,188.5,246,motion)}
    {label(217,238,'Out',motion,'start')}
  </>),
  assignment:drawing('Speed data for the free rotor',
    'The exact point at time zero is 12 rad/s. Its short tangent falls 6 rad/s per second. At 2 s the reading is 6.1 rad/s, with the full ±0.2 rad/s error interval shown by a vertical bar. No model curve is drawn.',271,<>
    {path('M66 18V197H387')}
    {path('M66 37H124M66 157H350M180 197V204M294 197V204',1,gray,'none','3 4')}
    {path('M66 37L98.3 71',2,inside)}
    {circle(66,37,4,inside,inside)}
    {path('M294 151V159M287 151H301M287 159H301',1.9,red)}
    {circle(294,155,2,red,red)}
    {label(296,127,'6.1 ± 0.2',red)}
    {label(45,42,'12',gray)}{label(45,162,'6',gray)}{label(45,202,'4',gray)}
    {label(66,231,'0')}{label(180,231,'1')}{label(294,231,'2')}{label(361,231,'t (s)')}
    {label(291,30,'Speed (rad/s)')}{label(147,93,'−6 rad/s²',inside)}
    {label(210,257,'Tangent at start only',gray,'middle',15)}
  </>)
} satisfies Figures
