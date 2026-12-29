import {drawing,label,path,circle,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A plane cuts all three axes',
    'In an axonometric view of the positive octant, the plane cuts x at 2 cm, y at 3 cm and z at 6 cm. The three dashed edges run from the origin behind the triangular face to those intercepts.',358,<>
    {path('M119.914 297L184 38L280.129 315.5Z',1.8,ink,wash)}
    {path('M184 260V38M184 260L119.914 297M184 260L280.129 315.5',1,gray,'none','5 4')}
    {label(165,255,'O',gray)}
    {arrow(119.914,297,58.426,332.5,gray,true,1.25)}
    {arrow(280.129,315.5,327.76,343,gray,true,1.25)}
    {arrow(184,38,184,12,gray,true,1.25)}
    {label(155,25,'z',gray)}{label(42,337,'x',gray)}{label(344,348,'y',gray)}
    {circle(184,38,3,red,red)}{circle(119.914,297,3,red,red)}{circle(280.129,315.5,3,red,red)}
    {label(202,44,'6 cm',red,'start')}{label(99,292,'2 cm',red,'end')}{label(296,307,'3 cm',red,'start')}
  </>),
  'example-2':drawing('Meridian of a capped paraboloid',
    'A section through the z-axis. The line z = 4 caps the bowl z = x² in the y = 0 plane. A horizontal stripe represents the cut through a thin slice. Its width depends on z.',303,<>
    {path('M102 36Q210 468 318 36Z',2,ink,wash)}
    {path('M133.632 144H286.368L283.485 152H136.515Z',1.4,inside,paper)}
    {axis(50,252,384,252)}{axis(210,10,210,280)}
    {label(227,24,'z',gray)}{label(390,258,'x',gray)}
    {label(86,42,'z = 4',ink,'end')}
    {label(187,276,'0')}
    {path('M289 148H354',1.1,inside)}
    {label(354,134,'Slice',inside)}
    {label(87,192,'z = x²')}
    {path('M122 188H151',1.1)}
  </>),
  'example-3':drawing('A sphere and a cone in section',
    'An equal-scale cross section in a vertical plane through the z-axis. An upward cone starts at the center of a sphere of radius 3 m. Only the portion above the cone and inside the sphere is shaded.',312,<>
    {circle(192,152,125,paper,gray,1.4)}
    {path('M192 152L103.612 63.612A125 125 0 0 1 280.388 63.612Z',1.75,ink,wash)}
    {path('M65 25L192 152L319 25',1.8,inside)}
    {axis(192,10,192,283)}{axis(35,152,365,152)}
    {label(208,21,'z',gray)}
    {path('M192 152L280.388 240.388M271 235L280.388 240.388L275 231',1.3)}
    {label(262,198,'3 m')}{label(174,171,'O')}
    {label(326,83,'Cone',inside)}
    {path('M300 44L326 62',1.2,inside)}
    {label(171,301,'Section y = 0',gray)}
  </>),
  assignment:drawing('Chamber section and azimuthal cut',
    'Left, a vertical section away from the vane. The chamber fills an annular sector between radii 0.20 and 0.40 m within 45 degrees of the upward axis. Right, a plan of azimuths with one missing 30 degree sector. The plan indicates angles only.',275,<>
    {path('M222 19V258',1,gray)}
    {label(107,26,'Section')}{label(317,26,'Azimuths')}
    {path('M39.289 133.289A100 100 0 0 1 180.711 133.289L145.355 168.645A50 50 0 0 0 74.645 168.645Z',1.7,ink,wash)}
    {axis(110,52,110,219)}
    {path('M74.645 168.645L110 204L145.355 168.645',1,gray,'none','6 4')}
    {circle(110,204,3,ink)}
    {label(128,64,'z',gray)}
    {path('M110 165A39 39 0 0 1 137.577 176.423M126 169L152 197H169',1.05,inside)}{label(187,202,'45°',inside)}
    {label(110,244,'0.20 to 0.40 m')}
    {path('M321 158L382.488 122.5A71 71 0 1 0 392 158Z',1.8,ink,wash)}
    {label(365,66,'30°',red)}
    {path('M372 72L380 142',1.2,red)}
    {label(321,254,'Vane omitted',gray)}
  </>)
} satisfies Figures
