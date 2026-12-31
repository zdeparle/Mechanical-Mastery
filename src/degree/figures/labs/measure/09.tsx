import {drawing,ink,paper,wash,green,inside,path,circle,label} from '../../Ink'

export default drawing('Four-wire thermometer',
  'Four wires run to a resistance element in a uniform bath. The outer leads supply current. The inner leads sense voltage at fixed terminals. The drawing does not select an excitation direction or show any meter reading.',220,<>
    {path('M40 117 V196 H380 V117',2)}
    {path('M41 128 H379 V195 H41 Z',1,green,wash)}
    {path('M85 57 V158 H182 M335 57 V158 H238 M145 57 V158 M275 57 V158',1.9)}
    {path('M182 158h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}
    {[85,145,275,335].map(x=><g key={x}>{circle(x,53,4,paper,ink,1.7)}</g>)}
    {circle(145,158,3.7,ink)}{circle(275,158,3.7,ink)}
    {label(85,34,'current',ink,'middle',16)}
    {label(335,34,'current',ink,'middle',16)}
    {label(210,34,'voltage',inside,'middle',17)}
    {path('M145 41 V28 H168 M252 28 H275 V41',1.2,inside)}
    {label(210,111,'sensor',ink,'middle',17)}
    {label(210,187,'bath',green,'middle',16)}
  </>)
