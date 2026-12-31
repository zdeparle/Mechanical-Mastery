import {drawing,path,rect,label,axis,arrow,ink,gray,green,wash} from '../Ink'

export default drawing(
  'Tank through its centerline',
  'Vertical section. The cylinder radius runs from the centerline to the wall. Liquid depth is 2 m, with z measured upward from the bottom.',
  248,<>
    {rect(158,59,82,164,wash,green)}
    {path('M158 44V223H240V44',3)}
    {path('M158 59H240',2.4,green)}
    {axis(199,42,199,234)}
    {path('M199 44V24 M240 39V24 M199 31H265',1,gray)}
    {path('M208 28l-9 3 9 3Z M231 28l9 3 -9 3Z',1,gray,gray)}
    {label(273,38,'0.50 m',ink,'start',22)}
    {path('M150 59H61 M150 223H61 M69 59V223',1,gray)}
    {path('M66 68l3 -9 3 9Z M66 214l3 9 3 -9Z',1,gray,gray)}
    {label(53,148,'2 m',ink,'end',22)}
    {label(105,47,'surface',green,'middle',22)}
    {arrow(286,223,286,86,ink,true,1.6)}
    {path('M248 223H295',1,gray)}
    {label(305,98,'z',ink,'middle',22)}
    {label(306,229,'bottom',ink,'start',22)}
  </>
)
