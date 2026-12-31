import {drawing,circle,label,path,rect,ink,inside,paper} from '../Ink'

export default drawing("Gripper power connections",
  "A single supply feeds each of the two force sensors through a common branch point. The two sensor leads remain separate. The drawing identifies the shared component without assigning a failure state.",212,<>
  {rect(17,65,95,70)}
  {label(65,94,'Supply')}{label(65,119,'0.2%',inside)}
  {path('M112 100H166 M166 47V153 M166 47H216 M166 153H216',1.8)}
  {circle(166,100,3.5,ink)}
  {rect(216,25,112,44,paper)}{rect(216,131,112,44,paper)}
  {label(272,53,'Sensor A')}{label(272,159,'Sensor B')}
  {path('M328 47H390 M328 153H390',1.65,inside)}
  {circle(394,47,4,paper,inside)}{circle(394,153,4,paper,inside)}
  {label(262,94,'With power')}{label(272,117,'1% each',inside)}
  {label(375,105,'Signals',inside)}
  {label(210,202,'Failure probability per demand',inside)}
</>)
