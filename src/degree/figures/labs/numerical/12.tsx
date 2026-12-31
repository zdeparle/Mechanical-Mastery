import {drawing,ink,paper,wash,gray,inside,path,rect,label,arrow} from '../../Ink'

export default drawing('Left surface of the slab',
  'A cutaway locates the left wall at x = 0. The coordinate increases into the slab, and the outward normal points in the opposite direction. The face area is 0.4 m². No temperatures or profile are shown.',211,<>
    {rect(184,77,223,102,wash)}

    {path('M157 50 H380 L407 77 H184 Z',1.6,ink,wash)}
    {path('M157 50 L184 77 V179 L157 152 Z',1.8,inside,paper)}
    {path('M157 66 L184 93 M157 85 L184 112 M157 104 L184 131 M157 123 L184 150 M157 142 L184 169',1,inside)}
    {arrow(170,115,31,115,ink,true,1.7)}
    {arrow(214,115,352,115,ink,true,1.7)}
    {label(83,80,'outward',ink,'middle',17)}
    {label(83,103,'normal',ink,'middle',17)}
    {label(366,121,'x',ink,'middle',18)}
    {label(134,199,'x = 0',inside,'middle',17)}
    {label(276,147,'slab',ink,'middle',18)}
    {label(277,31,'wall area 0.4 m²',inside,'middle',17)}
    {path('M180 34 H151 L130 55 L165 87',1.2,gray)}
  </>)
