import {drawing,ink,paper,wash,motion,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Unwinding at a tangent',
  'A strip leaves a circular roll tangentially, moving right at 400 mm/s. The radius R reaches the outer edge. The smaller circle is a rigid core of radius 20 mm. The sketch is schematic.',213,<>
    {circle(126,111,84,wash,ink,1.8)}
    {circle(126,111,37,paper)}
    {path('M126 27 H394',2.1)}
    {path('M121 111 H131 M126 106 V116',1.4)}
    {arrow(126,111,66.603,51.603,inside,false,1.55)}
    {label(73,92,'R',inside,'middle',19)}
    {path('M149 113 L232 153 H256',1.25)}
    {label(307,155,'core',ink,'middle',17)}
    {label(307,182,'20 mm',ink,'middle',17)}
    {arrow(240,45,361,45,motion,false,2)}
    {label(301,73,'400 mm/s',motion,'middle',17)}
    {label(298,23,'strip',ink,'middle',16)}
  </>)
