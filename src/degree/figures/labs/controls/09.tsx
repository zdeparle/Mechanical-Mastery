import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,arrow} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("Two ways to form the force request",
  "Both controllers use the same proportional term from command r minus position y. The derivative acts on tracking error in E and on negative measured position in M. Only one derivative branch is used in each replay. The requested force then reaches the limiter.",266,<>
    {label(20,32,'r',ink,'middle',18)}
    {arrow(14,53,56,53,ink,false,1.6)}
    {circle(74,53,17,paper)}
    {label(74,59,'Σ',ink,'middle',17)}
    {label(51,44,'+',ink)}{label(90,85,'−',ink)}
    {path('M16 208 H74 V71',1.55)}
    {tip(74,71,-90,ink)}
    {label(24,193,'y',ink,'middle',18)}
    {path('M91 53 H164',1.6)}
    {tip(164,53,0,ink)}
    {label(126,37,'r − y',ink)}
    {rect(165,30,80,46,wash)}
    {label(205,59,'Kp',ink,'middle',18)}
    {arrow(245,53,322,53,ink,false,1.6)}
    {circle(340,53,17,paper)}
    {label(340,59,'+',ink,'middle',20)}
    {arrow(357,53,403,53,ink,false,1.6)}
    {label(379,30,'u',ink,'middle',19)}
    {circle(117,53,2.5,ink)}
    {path('M117 53 V138 H180',1.6,red)}
    {tip(180,138,0)}
    {circle(74,208,2.5,ink)}
    {path('M74 208 H99 M135 208 H180',1.6,red)}
    {tip(180,208,0)}
    {path('M99 190 L136 208 L99 226Z',1.3,ink,paper)}
    {label(112,213,'−1',ink,'middle',15)}
    {label(151,126,'E',red,'middle',18)}
    {label(151,196,'M',red,'middle',18)}
    {rect(181,112,121,121,wash,ink,3)}
    {label(241,140,'Kd Δ/h',ink,'middle',17)}
    {label(241,178,'or',gray)}
    {label(241,213,'Kd Δ/h',ink,'middle',17)}
    {path('M302 173 H340 V72',1.55,red)}
    {tip(340,72,-90)}
    {label(238,256,'h = 20 ms',ink)}
  </>)
