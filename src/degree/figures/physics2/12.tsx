import {rise} from '../Plane'
import {motion,hatch,drawing,label,path,rect,circle,span,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

export const model={edition:'a962b02684d5', ...drawing('Axial travel required for refocusing',
  'A real object is at distance a left of the converging lens. Its initial real image is on the detector b to the right. A second detector position is another distance d to the right. The object is to move toward the lens.',210,<>
  {axis(22,106,403,106)}
  {path('M200 29Q176 106 200 173Q224 106 200 29Z',1.9,ink,wash)}
  {arrow(47,106,47,53,ink)}{arrow(54,73,110,73,motion)}
  {label(58,33,'object')}{label(201,21,'lens')}
  {rect(306,55,6,96,wash,ink)}{path('M376 55H382V151H376Z',1.6,gray,'none','5 4')}
  {arrow(314,76,373,76,motion)}{label(343,40,'detector')}
  {span(47,200,193,155,'a')}{span(200,309,193,155,'b')}{span(309,379,193,155,'d')}
</>)}

export default {
  assignment:drawing('Target and detector at the initial setting',
    'A 25 mm focal-length lens separates the target plane on the left from a detector of total width 12 mm spanning 2000 pitches on the right. The initial object distance is 125 mm. A lateral position change of 100 µm is along the target plane. The image distance is unspecified.',229,<>
    {axis(13,115,336,115)}
    {hatch(66,50,9,130)}
    {path('M218 33Q195 115 218 186Q241 115 218 33Z',1.9,ink,wash)}
    {label(218,21,'f = 25 mm')}
    {arrow(96,108,96,64,motion)}{label(143,56,'100 µm',motion)}
    {label(69,34,'target')}{label(325,43,'detector')}
    {rect(319,77,11,76,wash,ink)}
    {label(323,181,'2000 pitches')}
    {rise(345,77,153,332,'12 mm',6)}
    {span(75,218,209,184,'125 mm')}{span(218,324,209,186,'?')}
  </>),
  'example-1':drawing('A ray at the prism face',
    'A ray within glass of refractive index 1.50 arrives at a flat face at 45 degrees to the normal. The medium on the other side is either air of index 1.00 or liquid of index 1.33. No outgoing ray is drawn.',276,<>
    {rect(20,125,380,128,wash,'none')}
    {path('M20 125H400',2.2)}
    {axis(215,17,215,259)}
    {label(112,63,'Air 1.00')}{label(112,91,'or liquid 1.33')}
    {label(236,42,'Normal',gray,'start')}
    {arrow(99,241,215,125,inside)}
    {path('M169.745 170.255A64 64 0 0 0 215 189',1.25,gray)}
    {label(180,211,'45°')}
    {label(310,216,'Prism 1.50')}
    {circle(215,125,3,ink,ink)}
  </>),
  'example-2':drawing('Object and focal points',
    'A converging thin lens is drawn on the optical axis. The object stands 60 mm left of its center. Focal points lie 100 mm on either side. The object height is arbitrary and the axial spacing is to scale.',295,<>
    {path('M211 36Q188 114 211 192Q234 114 211 36Z',1.65,ink,wash)}
    {axis(20,114,400,114)}
    {path('M211 25V201',1.1,gray,'none','3 4')}
    {[61,361].map(x=><g key={x}>{circle(x,114,3,ink,ink)}{label(x,100,'F')}</g>)}
    {arrow(121,114,121,66,red)}
    {label(113,46,'Object',red)}
    {span(121,211,222,203,'60 mm')}
    {path('M61 121V235M121 120V203M211 224V236',1,gray)}
    {span(61,211,276,238,'100 mm')}
    {label(285,31,'Lens')}
    {path('M252 27H235L216 48',1.15)}
  </>),
  'example-3':drawing('A mark facing a concave mirror',
    'A spherical mirror faces left. Its vertex V is 300 mm from the center of curvature C. An upright 12 mm mark stands 450 mm left of V. The mirror arc and mark height share one scale.',310,<>
    {axis(22,112,396,112)}
    {path('M358.664 28A210 210 0 0 1 358.664 196',6,gray)}
    {path('M354.664 28A210 210 0 0 1 354.664 196',2,ink)}
    {circle(162.197,112,3,ink,ink)}
    {label(161,99,'C')}{label(390,107,'V')}
    {path('M57.197 112V103.6',3.4,red)}
    {path('M57 99V58H95',1,red)}
    {label(98,46,'12 mm',red)}
    {span(162.197,372.197,235,204,'300 mm')}
    {path('M57.197 119V255M372.197 241V255M162.197 119V205M372.197 118V205',1,gray)}
    {span(57.197,372.197,288,256,'450 mm')}
  </>)
} satisfies Figures
