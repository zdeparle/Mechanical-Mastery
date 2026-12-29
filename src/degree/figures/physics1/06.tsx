import {drawing,label,path,rect,circle,arrow,hatch,coil,paper,ink,gray,wash,red,motion,type Figures} from '../Ink'

export default {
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
