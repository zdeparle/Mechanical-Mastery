import {drawing,ink,paper,wash,red,green,inside,path,rect,circle,label,arrow} from '../../Ink'

export default drawing('Cold stream and bypass',
  'Hot fluid flows to the right in the upper passage. Cold fluid enters at the right and divides. One cold branch passes through the core while the other goes around it. The core outlet and mixed outlet are distinct measuring locations.',248,<>
    {rect(133,50,156,109,wash,ink,5)}
    {path('M24 79 H394 M394 128 H23 M335 128 V201 H219 M193 201 H77 V128',1.9)}
    {path('M193 190 L219 212 V190 L193 212 Z',1.75,ink,paper)}
    {arrow(48,79,107,79,red)}
    {arrow(303,79,362,79,red)}
    {arrow(383,128,349,128,green)}
    {arrow(247,128,175,128,green)}
    {arrow(311,201,262,201,green)}
    {arrow(35,128,15,128,green)}
    {[335,77].map(x=><g key={x}>{circle(x,128,3,ink)}</g>)}
    {[45,106].map(x=><g key={x}>{circle(x,128,4.7,paper,inside,2)}</g>)}
    {path('M45 134 V151 M106 134 V171 H134',1.35,inside)}
    {label(44,171,'mixed',inside,'middle',16)}
    {label(141,177,'core outlet',inside,'start',16)}
    {label(210,230,'bypass',ink,'middle',17)}
    {label(211,109,'core',ink,'middle',18)}
    {label(65,59,'hot in',red,'middle',17)}
    {label(352,59,'hot out',red,'middle',17)}
    {label(362,111,'cold in',green,'middle',16)}
  </>)
