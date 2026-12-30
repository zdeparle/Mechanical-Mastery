import {drawing,type PairDrawings,ink,paper,wash,gray,green,inside,path,rect,label,hatch} from '../../Ink'

export default {
  a:drawing('Submerged strip of a vertical wall',
    'Water reaches the vertical gate on one side, with air on the other. The upper and lower edges are 1 m and 3 m down from the free surface. Both the free surface and dry side are at atmospheric pressure.',237,<>
      {rect(23,44,237,174,wash,'none')}
      {path('M23 44 H260 M23 218 H260',1.6)}
      {path('M31 44 L40 52 L49 44 M32 54 H48 M36 59 H44',1.1,green)}
      {hatch(260,20,17,78,9)}{hatch(260,206,17,16)}
      {rect(260,98,17,108,paper,ink,0)}
      {path('M264 98 V206',3,inside)}
      {label(124,30,'free surface',green,'middle',17)}
      {label(210,149,'water',ink,'middle',17)}{label(338,147,'dry side',ink,'middle',17)}
      {path('M91 44 V206 H254 M180 44 V98 H254',1,gray)}
      {path('M88 53 L91 44 L94 53 Z M88 197 L91 206 L94 197 Z M177 53 L180 44 L183 53 Z M177 89 L180 98 L183 89 Z',1,ink,ink)}
      {label(69,128,'3 m',ink,'middle',17)}{label(156,77,'1 m',ink,'middle',17)}
      {label(300,105,'gate',inside,'start',17)}
    </>)
} satisfies PairDrawings
