import {drawing,label,path,circle,axis,arrow,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('An inclined screen over its footprint',
    'Axonometric view. The shaded screen z = 5 − 2x + y stands above a horizontal rectangle measuring 1 m parallel to x and 2 m parallel to y. Vertical dashed lines join corresponding corners. The velocity is (3, 4, −1) m/s. No surface normal has been drawn.',417,<>
    {path('M172 306L135.627 327L208.373 369L244.746 348Z',1.4)}
    {axis(172,306,172,18)}
    {path('M135.627 327V201M208.373 369V159M244.746 348V54',1.2,gray,'none','5 4')}
    {path('M172 96L135.627 201L208.373 159L244.746 54Z',1.8,ink,wash)}
    {arrow(135.627,327,64.613,368,gray,true,1.45)}{arrow(244.746,348,310.564,386,gray,true,1.45)}
    {label(49,380,'x',gray)}{label(326,397,'y',gray)}{label(152,24,'z',gray)}
    {label(128,307,'1 m')}{label(224,323,'2 m')}
    {label(190,286,'O',gray)}
    {path('M227 105H299',1.2)}
    {label(310,110,'Screen',ink,'start')}
    {arrow(302,151,321.053,250,inside,true)}
    {label(346,209,'v',inside)}
    {label(266,276,'(3, 4, −1) m/s',inside,'start',15)}
  </>),
  'example-2':drawing('The side of a cylinder without its caps',
    'An open cylinder is centered on the z-axis. The side extends from z = 0 to z = H, and its radius is R. The upper and lower disks are excluded from the requested integral.',299,<>
    {path('M98 70A94 34 0 0 0 286 70V223A94 34 0 0 1 98 223Z',1.9,ink,wash)}
    {path('M98 70A94 34 0 0 1 286 70',1.8)}
    {path('M98 223A94 34 0 0 1 286 223',1,gray,'none','5 4')}
    {axis(192,12,192,279)}
    {label(210,24,'z',gray)}
    {path('M192 70H286M276 67L286 70L276 73',1.3)}
    {label(233,58,'R')}
    {circle(192,70,2.4,ink,ink)}
    {path('M296 70H371M296 223H371M364 70V223M361 80L364 70L367 80M361 213L364 223L367 213',1.2,gray)}
    {label(381,152,'H')}
    {label(59,81,'z = H')}{label(59,227,'z = 0')}
    {path('M98 150H56',1,inside)}{label(51,135,'Side',inside)}
  </>),
  assignment:drawing('Meridian of a coated hood',
    'Profile in a vertical plane through the z-axis. The curved hood follows z = 4 − x² in this plane. The base at z = 0 has radius 2 m. The dashed base line is not part of the coating.',302,<>
    {axis(202,10,202,278)}{axis(41,245,373,245)}
    {path('M94 245Q202 -187 310 245',3.2,inside)}
    {path('M94 245H310',1.6,gray,'none','5 4')}
    {label(221,22,'z',gray)}{label(391,251,'x',gray)}
    {label(176,31,'4')}{label(94,271,'−2')}{label(310,271,'2')}
    {path('M262 95.667H340',1.1,inside)}
    {label(327,81,'Coating',inside)}
    {label(202,288,'Section y = 0 m',gray)}
  </>)
} satisfies Figures
