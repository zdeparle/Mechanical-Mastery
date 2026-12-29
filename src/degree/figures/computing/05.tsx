import {drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two sides of the drive',
    'A 1000 W electrical input reaches a motor. The motor efficiency at this operating point is 0.81. The shaft runs at 1800 rpm. The shaft torque remains unknown.',218,<>
    {rect(117,63,138,99,wash,ink,11)}
    {rect(255,78,13,69,paper)}
    {path('M268 106H379V119H268Z',1.45,ink,wash)}
    {axis(258,112.5,392,112.5)}
    {path('M135 73H238M135 81H238M135 144H238M135 152H238',1,gray)}
    {label(186,119,'η = 0.81')}
    {arrow(29,112,117,112,inside,true)}
    {label(62,72,'1000 W',inside)}{label(61,94,'Input',inside)}
    {label(329,73,'1800 rpm',motion)}
    {path('M294 107C291 89 318 86 318 110S305 139 297 132',1.6,motion,'none','5 4')}
    {arrow(297,132,293,124,motion)}
    {label(188,195,'Motor')}{label(326,166,'T = ?',inside)}
  </>),
  assignment:drawing('Which port carries the 720 W label?',
    'A motor of efficiency 0.85 drives a five-to-one reduction of efficiency 0.92. Two separate leaders mark the electrical input before the motor and the 1500 rpm shaft between motor and reducer. The final output lies to the right.',249,<>
    {rect(76,87,105,94,wash,ink,6)}
    {rect(253,87,95,94,wash,ink,6)}
    {arrow(24,135,76,135,inside,true)}
    {path('M181 128H253V142H181Z M348 128H397V142H348Z',1.5,ink,paper)}
    {axis(181,135,253,135)}
    {label(128,120,'Motor')}{label(128,156,'η 0.85')}
    {label(301,120,'5 to 1')}{label(301,156,'η 0.92')}
    {path('M45 130V57M217 126V57M371 145V194',1.15,inside)}
    {circle(45,135,3.75,inside,inside)}{circle(217,131,3.75,inside,inside)}
    {circle(371,141,3.75,inside,inside)}
    {label(22,27,'Electrical',inside,'start')}{label(22,48,'input',inside,'start')}
    {label(217,27,'Motor shaft',inside)}{label(217,48,'1500 rpm',motion)}
    {label(337,218,'Output',inside)}
  </>)
} satisfies Figures
