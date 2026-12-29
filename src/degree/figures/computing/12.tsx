import {drawing,label,path,rect,circle,axis,arrow,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Velocity and acceleration at the start',
    'A point starts at x = 0 m and moves to the right at 2 m/s. The given acceleration of −4 m/s² points to the left. Different arrow styles distinguish velocity and acceleration. The location after the 0.1 s step is left open.',208,<>
    {path('M36 142H384M36 148H384',1.8)}
    {axis(198,111,198,170)}
    {rect(171,102,54,39,wash,ink,4)}
    {circle(198,121,3.6,ink)}
    {arrow(198,44,339,44,motion)}
    {label(274,27,'2 m/s',motion)}
    {arrow(198,79,57,79,inside,true)}
    {label(124,60,'−4 m/s²',inside)}
    {label(198,189,'x = 0 m')}
  </>),
  'problem-2':drawing('A threshold inside one sampling interval',
    'The measured force is 14 N at 0.2 s and 26 N at 0.5 s. The dashed horizontal line is a 22 N threshold. The sampling times are marked. The time at which the threshold is reached is left for interpolation.',244,<>
    {path('M70 30V190H385')}
    {path('M70 165H115V190M70 45H355V190',1,gray,'none','3 5')}
    {path('M70 85H384',1.4,red,'none','6 4')}
    {circle(115,165,4.5,inside,inside)}{circle(355,45,4.5,inside,inside)}
    {label(51,50,'26',ink,'end')}{label(51,90,'22',red,'end')}{label(51,170,'14',ink,'end')}
    {label(115,218,'0.2')}{label(355,218,'0.5')}
    {label(100,24,'F (N)')}{label(227,219,'Time (s)')}
  </>)
} satisfies Figures
