import {drawing,label,path,circle,arrow,ink,paper,gray} from '../Ink'

export default drawing(
  'Truss bars and tip segment',
  'The two bars share a joint at the origin. Their tips are at (4, 1) m and (1, 3) m. A dashed segment connects the tips in the same plane.',
  242,<>
    {arrow(75,201,75,18,ink,true,1.3)}
    {arrow(75,201,381,201,ink,true,1.3)}
    {label(55,27,'y',ink,'middle',22)}
    {label(397,208,'x',ink,'middle',22)}
    {path('M127 45L283 149',1.5,gray,'none','6 5')}
    {path('M127 45L75 201L283 149',8)}
    {path('M127 45L75 201L283 149',4.5,paper)}
    {circle(75,201,5)}
    {circle(127,45,5)}
    {circle(283,149,5)}
    {label(139,36,'(1, 3) m',ink,'start',22)}
    {label(301,156,'(4, 1) m',ink,'start',22)}
    {label(73,232,'joint',ink,'middle',22)}
  </>
)
