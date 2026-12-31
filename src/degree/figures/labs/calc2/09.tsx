import {drawing,ink,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Reference ray at the port',
  'A radius starts at the marked origin and meets a short section of the port boundary. An arc measures the angle counterclockwise from the horizontal. The ray is illustrative.',227,<>
    {path('M214 22 Q273 20 304 55 T343 144',2.2,ink)}
    {path('M89 183 L304 55',1.8,inside)}
    {circle(304,55,4,inside,inside)}
    {arrow(89,183,383,183,ink,true,1.55)}
    {circle(89,183,4,ink)}
    {path('M172 183 A83 83 0 0 0 160.31 140.54',1.5)}
    {path('M159 141 L160 152 L168 146 Z',1,ink,ink)}
    {label(206,160,'angle',ink,'middle',17)}
    {label(178,98,'radius',inside,'middle',18)}
    {label(79,209,'origin',ink,'middle',17)}
    {label(345,42,'edge',ink,'middle',17)}
    {label(311,209,'horizontal',ink,'middle',16)}
  </>)
