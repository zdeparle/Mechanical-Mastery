import {drawing,ink,wash,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Scanner coordinates',
  'The strip bends upward and widens toward the right as scanner coordinate u increases. A transverse scan starts at v equal to zero on the lower edge and ends at v equal to one on the upper edge.',236,<>
    {path('M53 175 Q210 175 367 119 V22 Q210 104 53 130 Z',1.7,ink,wash)}
    {arrow(151,202,295,202,ink,true,1.6)}
    {label(314,208,'u',ink,'middle',18)}
    {path('M210 161 V90',1.4,inside)}
    {circle(210,161,3.5,inside,inside)}
    {circle(210,90,3.5,inside,inside)}
    {label(253,169,'v = 0',inside,'middle',17)}
    {label(181,79,'v = 1',inside,'middle',17)}
    {label(132,148,'strip',ink,'middle',17)}
    {path('M216 122 H243',1.1)}
    {label(302,126,'scan',ink,'middle',17)}
  </>)
