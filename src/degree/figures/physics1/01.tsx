import {drawing,label,path,rect,axis,arrow,hub,paper,ink,gray,wash,red,motion,type Figures} from '../Ink'

export default {
  'example-4':drawing('One rail, two drive schedules',
    'At the starting marker, x = 0, the carriage is moving left at 0.40 m/s. The travel limit is 0.30 m to its left. Below, two timelines show one second of acceleration to the right and one second of coasting in opposite orders.',303,<>
    {rect(36,104,350,10,wash,ink,2)}
    {path('M77 23V133',2,red,'none','7 4')}
    {label(78,21,'Limit',red)}
    {rect(224,54,84,32,wash,ink,4)}
    {hub(239,95,9)}{hub(293,95,9)}
    {axis(266,41,266,133)}
    {arrow(218,72,125,72,motion)}
    {label(159,49,'−0.40 m/s',motion)}
    {label(77,145,'−0.30 m')}{label(266,145,'0')}
    {arrow(316,133,377,133,gray,true,1.2)}{label(393,138,'x',gray)}
    {path('M23 168H396',1,gray)}
    {rect(68,191,146,30,wash,ink,2)}{rect(214,191,146,30,paper,ink,2)}
    {rect(68,230,146,30,paper,ink,2)}{rect(214,230,146,30,wash,ink,2)}
    {label(41,211,'A')}{label(41,250,'B')}
    {label(141,212,'+1.20 m/s²',motion)}{label(287,251,'+1.20 m/s²',motion)}
    {label(287,212,'Coast')}{label(141,251,'Coast')}
    {label(68,285,'0')}{label(214,285,'1 s')}{label(360,285,'2 s')}
  </>)
} satisfies Figures
