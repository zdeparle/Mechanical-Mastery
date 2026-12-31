import {drawing,ink,paper,wash,gray,inside,path,circle,label} from '../../Ink'

export default drawing('Analyzer viewed from the meter',
  'Looking from the power meter toward the beam, the positive dial angle runs counterclockwise from a horizontal reference. The oblique line shows an arbitrary analyzer setting. The incident polarization direction is unknown.',204,<>
    {circle(120,100,88,wash)}
    {circle(120,100,76,paper)}
    {path('M120 100 H212',1.35,gray,'none','7 4')}
    {path('M61 147 L179 53',2.3,inside)}
    {circle(120,100,4,ink)}
    {path('M160 100 A40 40 0 0 0 151.28 75.064',1.75,ink)}
    {path('M158.5 77.5 L151.28 75.064 L153.2 83 Z',1.5,ink,ink)}
    {label(181,86,'+',ink,'middle',17)}
    {label(279,106,'reference',ink,'middle',17)}
    {path('M187 46 L207 33 H228',1.35,inside)}
    {label(293,38,'analyzer',inside,'middle',17)}
    {label(303,159,'view from',ink,'middle',16)}
    {label(303,184,'the meter',ink,'middle',16)}
  </>)
