import {guide,rise} from '../Plane'
import {green,axis,span,drawing,label,path,rect,circle,arrow,hatch,coil,paper,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'c66d12d1d005', ...drawing('Start and equilibrium positions on a lossless guide',
  'The block starts at rest at x = 0. Its center reaches x = d at equilibrium under a constant rightward pull. The spring symbol stands for the specified nonlinear restoring law. The drawing does not prescribe the speed at d.',205,<>
  {hatch(22,36,14,101)}{path('M36 120H397',2)}
  {coil(36,93,117,5,10)}{rect(117,67,63,53,wash,ink,3)}
  {label(148,99,'m')}{arrow(181,91,256,91,red)}{label(227,76,'pull',red)}
  {path('M282 120V67H345V120',1.7,gray,'none','6 4')}
  {axis(148,48,148,169)}{axis(314,48,314,169)}
  {label(148,34,'release')}{label(314,34,'equilibrium')}
  {span(148,314,168,125,'d')}{label(148,191,'x = 0')}
</>)}

export default {
  assignment:drawing('Loss on approach and contact on the loop',
    'The bead starts at rest at height h above the loop bottom. Only the approach removes energy. The circular path has radius 0.400 m. The marked angle runs from the downward radius toward a point in the lower right quadrant.',258,<>
    {path('M78 28C103 80 119 223 266 223',2.7,red)}
    {circle(266,131,92,'none',ink,2.3)}{circle(78,28,5,wash,ink)}
    {rise(52,28,223,71,'h')}{guide('M71 223H266')}
    {path('M266 223V131L343.31 180.80',1.5)}
    {path('M266 163A32 32 0 0 0 292.89 148.31',1.5,green)}
    {circle(266,131,3.2,ink)}{circle(343.31,180.80,4,green)}
    {label(292,173,'θ',green)}{arrow(266,131,326.2,61.44,ink,false,1.4)}
    {label(261,85,'0.400 m')}
    {label(143,16,'release')}{label(106,160,'loss',red)}{path('M124 155L134 148',1,red)}
    {label(266,247,'loop entry')}
  </>),
  'example-3':drawing('First contact on the rough guide',
    'A block of mass 1.50 kg moves right at 2.00 m/s. It has just met the relaxed end of a horizontal spring anchored at the right wall. Friction acts at the horizontal guide.',222,<>
    {hatch(24,154,355,12,9)}
    {hatch(379,32,12,134,9)}
    {rect(56,70,110,84,wash,ink,3)}
    {label(111,117,'1.50 kg')}
    {rect(166,84,7,56,paper,ink,1)}
    {coil(173,112,379,8,17)}
    {label(269,75,'300 N/m')}
    {arrow(63,46,166,46,motion)}{label(114,29,'2.00 m/s',motion)}
    {label(112,197,'μₖ = 0.20')}{label(289,197,'μₛ = 0.30')}
  </>),
  'example-4':drawing('A sensor on the outside of a dome',
    'A free bead is launched horizontally at 2.00 m/s from the top of the two-meter-radius dome. A sensor sits on the outer surface at 60 degrees clockwise from the upward radius. The bead is shown only at launch.',275,<>
    {path('M50 216A160 160 0 0 1 370 216Z',1.8,ink,wash)}
    {path('M210 56V216L348.564 136',1.2,gray)}
    {path('M210 150A66 66 0 0 1 267.158 183',1.3)}
    {circle(210,216,3,ink)}
    {label(256,145,'60°')}{label(193,163,'2.00 m',ink,'end')}
    {circle(210,48,8)}{arrow(222,48,328,48,motion)}
    {label(267,31,'2.00 m/s',motion)}
    {circle(348.564,136,5,red,red)}
    {path('M354 131L382 104V86',1,red)}
    {label(375,75,'Sensor',red)}
    {label(210,248,'Center',gray)}
  </>)
} satisfies Figures
