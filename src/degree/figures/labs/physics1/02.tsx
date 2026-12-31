import {drawing,ink,paper,wash,gray,inside,path,rect,circle,label,arrow} from '../../Ink'

export default drawing('One camera frame',
  'A camera frame contains a bead and a wall stripe fixed at ground x equal to 1.500 m. The camera axes point right and up. The positions in this single frame are schematic.',231,<>
    {rect(49,46,323,144,paper,gray,4)}
    {rect(283,47,12,142,wash,inside)}
    {path('M286 50 V186 M291 50 V186',1.2,inside)}
    {arrow(88,153,88,69,ink,true,1.55)}
    {arrow(88,153,179,153,ink,true,1.55)}
    {label(71,75,'y',ink,'middle',18)}
    {label(194,159,'x',ink,'middle',18)}
    {label(117,177,'camera',ink,'middle',16)}
    {circle(213,99,8,wash,ink,1.8)}
    {label(213,78,'bead',ink,'middle',17)}
    {label(291,31,'wall stripe',inside,'middle',17)}
    {label(272,215,'ground x = 1.500 m',inside,'middle',17)}
  </>)
