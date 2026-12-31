import {drawing,label,path,circle,arrow,ink,red,paper} from '../Ink'

export default drawing(
  'Brace and applied force',
  'The brace and applied force both start at the origin in the xy plane. The brace points toward (3, 4, 0). The force is (80, 40, 0) N. The force and position vectors use different scales.',
  218,<>
    {arrow(64,181,64,14,ink,true,1.4)}
    {arrow(64,181,388,181,ink,true,1.4)}
    {label(45,25,'y',ink,'middle',22)}
    {label(403,187,'x',ink,'middle',22)}
    {path('M64 181L172 37',10)}
    {path('M64 181L172 37',6,paper)}
    {circle(172,37,6)}
    {label(188,41,'(3, 4, 0)',ink,'start',22)}
    {arrow(64,181,310,58,red,false,2.6)}
    {label(244,128,'(80, 40, 0) N',red,'start',22)}
    {path('M235 95L243 101H368',1.3,red)}
    {circle(64,181,6)}
    {label(66,209,'origin',ink,'middle',22)}
    <g transform="translate(98 110) rotate(-53.130102354)">{label(0,0,'brace',ink,'middle',22)}</g>
  </>
)
