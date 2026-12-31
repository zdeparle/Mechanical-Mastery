import {drawing,ink,wash,gray,inside,path,label,arrow} from '../../Ink'

export default drawing('Edge of the contact patch',
  'The 20 mm side of a contact patch forms its straight edge. Coordinate s increases inward, perpendicular to that edge. A dashed line parallel to the edge marks a sample station.',215,<>
    {path('M78 54 H381 L368 79 L381 104 L368 129 L381 154 L368 179 H78 Z',1.7,ink,wash)}
    {path('M78 54 V179',3,inside)}
    {path('M30 54 H70 M30 179 H70 M39 54 V179',1.1,gray)}
    {path('M36 64 L39 54 L42 64 Z M36 169 L39 179 L42 169 Z',1,gray,gray)}
    <g transform="translate(26 116) rotate(-90)">{label(0,0,'20 mm',ink,'middle',17)}</g>
    {path('M262 54 V179',1.45,gray,'none','7 5')}
    {label(262,38,'station',ink,'middle',16)}
    {label(156,96,'patch',ink,'middle',18)}
    {arrow(78,131,205,131,ink,true,1.6)}
    {label(220,137,'s',ink,'middle',19)}
    {label(78,201,'edge',inside,'middle',17)}
  </>)
