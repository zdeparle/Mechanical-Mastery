import {drawing,ink,paper,wash,inside,path,rect,circle,label,axis,arrow} from '../../Ink'

export default drawing('Fixed references on the plate',
  'Viewed from above the mounting plane, a crosshair marks an example nominal hole axis. Reference edges lie along the left and bottom of the plate. The coordinate axes point right and up.',230,<>
    {rect(83,35,286,135,wash)}
    {path('M79 35 V174 H369',3,inside)}
    {axis(181,83,231,83)}
    {axis(206,58,206,108)}
    {circle(206,83,5,paper,ink,1.5)}
    {path('M212 89 L238 115 H254',1.25)}
    {label(309,112,'nominal',ink,'middle',17)}
    {label(309,138,'axis',ink,'middle',17)}
    {arrow(58,170,58,46,ink,true,1.6)}
    {label(58,31,'y',ink,'middle',18)}
    {arrow(83,194,183,194,ink,true,1.6)}
    {label(199,200,'x',ink,'middle',18)}
    {label(299,193,'reference',inside,'middle',16)}
    {label(299,217,'edges',inside,'middle',16)}
  </>)
