import {drawing,ink,paper,wash,gray,motion,path,rect,circle,label,arrow} from '../../Ink'

export default drawing('Plan of the carriage guide',
  'One generic segment of a horizontal guide turns left. The carriage faces along the tangent. The endpoint speeds are named u and v. The small axes at the carriage mark the positive forward and left directions, with no force or speed magnitudes.',232,<>
    {path('M32 151 H131 A218 218 0 0 0 319.79 42 L345.78 57 A248 248 0 0 1 131 181 H32 Z',1.7,ink,wash)}
    {path('M28 166 H131 A233 233 0 0 0 332.79 49.5',1,gray,'none','12 4 2 4')}
    {path('M131 139 V192 M312 37 L354 62',1.5)}
    <g transform="translate(229.47 144.17) rotate(-25)">
      {rect(-31,-19,62,38,paper,ink,6)}
      {[-21,21].map(x=><g key={x}>{circle(x,13,3)}{circle(x,-13,3)}</g>)}
      {arrow(0,0,96,0,ink,true,1.65)}
      {arrow(0,0,0,-86,ink,true,1.65)}
      {circle(0,0,3,ink)}
    </g>
    {label(180,49,'+ left',ink,'middle',18)}
    {label(354,136,'+ forward',ink,'middle',17)}
    {label(130,213,'u',motion,'middle',19)}
    {label(347,32,'v',motion,'middle',19)}
    {label(255,193,'carriage',ink,'middle',17)}
    {label(61,135,'guide',gray,'middle',17)}
  </>)
