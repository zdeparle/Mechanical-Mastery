import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Commanded overtravel before compliance",
    "An unloaded command would carry the tool point 1.5 mm beyond the nominal surface. Robot stiffness and surface stiffness act in series after contact. The loaded equilibrium position is unknown.",214,<>
    {hatch(26,70,15,87)}{hatch(379,70,15,87)}
    {coil(41,111,237,8)}{coil(276,111,379,5)}
    {rect(237,72,19,78,wash)}
    {path('M256 111H276',1.7)}
    {axis(256,45,256,185)}
    {path('M320 51V90',1.4,motion,'none','5 4')}
    {arrow(256,57,320,57,motion)}
    {label(288,40,'1.5 mm',motion)}
    {label(133,90,'Robot')}
    {label(147,154,'120 or 30 N/mm')}
    {label(330,154,'60 N/mm')}
    {label(210,200,'Command relative to first contact',gray,'middle',14)}
  </>),
  'example-3':drawing("An inclined plane and two stiffness directions",
    "The polishing head has robot stiffnesses of 20 N/mm along x and 80 N/mm along y. The plane tangent points up and left. The inward normal points up and right along (0.6,0.8). The commanded overlap is 0.720 mm.",250,<>
    {path('M124 41L372 227L384 211L136 25Z',1.6,ink,wash)}
    {path('M124 41L372 227',2)}
    {path('M62 134H248V230',1,gray,'none','5 4')}
    {circle(248,134,4.5,ink,ink)}
    {arrow(251,130,299,66,inside,true)}
    {path('M245 132L180 83',6,paper)}
    {arrow(245,132,180,83,inside,true)}
    {label(305,54,'n inward',inside)}
    {label(154,97,'t',inside)}
    {label(314,129,'0.720 mm',motion)}
    {path('M294 115L275 94',1,motion)}
    {arrow(38,204,99,204,gray,true,1.3)}{arrow(38,204,38,143,gray,true,1.3)}
    {label(111,210,'x',gray)}{label(38,131,'y',gray)}
    {label(127,172,'kᵧ = 80 N/mm',ink)}
    {label(98,231,'kₓ = 20 N/mm')}
  </>),
} satisfies Figures
