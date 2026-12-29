import {drawing,label,path,circle,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Separating the top face',
    'A cube in the positive octant extends from 0 to 2 in x, y and z. In this axonometric view the upper face at z = 2 is shaded and its boundary is emphasized. The origin is the hidden lower rear corner.',334,<>
    {path('M231 48L111 91.2V222.79L201 280.39L321 237.19V105.6Z',1.7)}
    {path('M231 179.59V48M231 179.59L111 222.79M231 179.59L321 237.19',1.05,gray,'none','6 4')}
    {path('M231 48L111 91.2L201 148.8L321 105.6Z',2.1,inside,wash)}
    {path('M201 148.8V280.39',1.75)}
    {arrow(111,222.79,41,247.99,gray,true,1.35)}
    {arrow(321,237.19,375,271.75,gray,true,1.35)}
    {arrow(231,48,231,11,gray,true,1.35)}
    {label(26,260,'x',gray)}{label(387,286,'y',gray)}{label(249,21,'z',gray)}
    {label(216,103,'z = 2',inside)}
    {label(207,319,'Side length 2')}
  </>),
  assignment:drawing('Two readings on one hemisphere',
    'A hemisphere of radius 3 m is shown above its equator. The circulation follows the rim counterclockwise seen from +z. A separate arrow shows the outward normal at one point on the curved surface. No replacement disk is drawn.',293,<>
    {path('M72 183A128 128 0 0 1 328 183A128 48 0 0 1 72 183Z',1.8,ink,wash)}
    {path('M72 183A128 48 0 0 1 328 183',1.2,inside,'none','5 4')}
    {path('M72 183A128 48 0 0 0 328 183',2.1,inside)}
    {path('M196 225.995L210 230.853L196.1 235.995',1.85,inside)}
    {axis(200,10,200,218)}
    {label(219,24,'z',gray)}
    {path('M200 183H328M318 180L328 183L318 186',1.2)}
    {circle(200,183,3,ink)}
    {label(260,169,'3 m')}
    {arrow(290.51,92.49,346,37,red,true)}
    {label(363,40,'n',red)}
    {label(200,270,'Equator traversal',inside)}
  </>)
} satisfies Figures
