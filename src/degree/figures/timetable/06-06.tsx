import {drawing,ink,paper,wash,gray,motion,inside,path,circle,label,axis} from '../Ink'

export default drawing('Offset mass seen along the axis',
  'In an end view of the drive, the center of the 0.010 kg mass is displaced 4 mm from the rotation axis. The test covers speeds from 100 to 200 rad/s.',225,<>
    {circle(143,107,84,wash)}
    {circle(143,107,21,paper)}
    {axis(65,107,249,107)}
    {axis(143,12,143,203)}
    {circle(143,107,3,ink)}
    {circle(202,107,10,paper,inside,2)}
    {circle(202,107,2.5,inside,inside)}
    {path('M206 95 L251 55 H274',1.2,inside)}
    {label(286,60,'0.010 kg',inside,'start')}
    {path('M143 132 V160 M202 122 V160 M143 154 H202',1,gray)}
    {path('M151 151 L143 154 L151 157 Z M194 151 L202 154 L194 157 Z',1,gray,gray)}
    {label(172,143,'4 mm')}
    {path('M76 40 A95 95 0 0 0 49 116',2,motion,'none','6 4')}
    {path('M43 105 L49 116 L54 105',1.7,motion)}
    {path('M139 110 L107 141 H60',1.2,gray)}
    {label(34,146,'Axis')}
    {label(317,123,'100 rad/s',motion)}
    {label(317,147,'to 200 rad/s',motion)}
  </>)
