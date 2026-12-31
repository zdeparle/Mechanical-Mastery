import {drawing,ink,paper,wash,gray,green,motion,path,rect,circle,label,axis,arrow} from '../../Ink'

export default drawing('Inclining test, end view',
  'The upright outline locates the test apparatus before any shift is measured. A plumb line hangs from a pivot above the transverse scale. The test weight can travel across the platform. A separate payload sits on the centerline. The drawing gives no plumb readings.',271,<>
    {path('M39 169 H381 L351 237 H69 Z',1.9,ink,wash)}
    {path('M17 207 H55 M365 207 H403 M17 214 h18 M385 214 h18',1.5,green)}
    {rect(64,139,54,30,paper,ink,3)}
    {label(91,160,'test',ink,'middle',17)}
    {arrow(65,119,143,119,motion)}
    {label(102,106,'+d',motion,'middle',17)}
    {rect(164,82,92,87,paper,ink,3)}
    {axis(210,54,210,230)}
    {label(210,132,'payload',ink,'middle',17)}
    {path('M276 169 V39 H321',2)}
    {circle(321,39,4,paper,ink,1.6)}
    {path('M321 43 V118',1.35)}
    {path('M321 118 L314 131 L321 139 L328 131 Z',1.55,ink,wash)}
    {rect(288,144,66,14,paper,gray)}
    {Array.from({length:9},(_,i)=><g key={i}>{path('M'+(293+i*7)+' 144v'+(i%2===0?8:4),1.1)}</g>)}
    {label(321,25,'pivot',ink,'middle',17)}
    {label(365,85,'plumb',ink,'middle',17)}
    {label(383,158,'scale',ink,'middle',16)}
    {label(210,257,'platform',ink,'middle',18)}
  </>)
