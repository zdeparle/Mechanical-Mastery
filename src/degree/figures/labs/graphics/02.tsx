import {drawing,ink,paper,wash,path,rect,label,arrow} from '../../Ink'

export default drawing('Coordinates of the plate',
  'The front, top and side of the plate share three physical directions. Horizontal x runs along the front face, y goes into the part and z points up.',233,<>
    {path('M89 100 H293 L368 44 H164 Z',1.7,ink,wash)}
    {path('M293 100 L368 44 V145 L293 201 Z',1.7,ink,wash)}
    {rect(89,100,204,101,paper)}
    {label(191,162,'front',ink,'middle',18)}
    {label(228,77,'top',ink,'middle',17)}
    {label(331,132,'side',ink,'middle',17)}
    {arrow(17,108,17,45,ink,true,1.7)}
    {arrow(17,108,92,52,ink,true,1.7)}
    {arrow(17,108,56,108,ink,true,1.7)}
    {label(17,31,'z',ink,'middle',18)}
    {label(104,48,'y',ink,'middle',18)}
    {label(69,115,'x',ink,'middle',18)}
  </>)
