import {guide,tx,ty,axes} from '../Plane'
import {circle,hatch,drawing,label,path,rect,axis,arrow,hub,paper,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'37ee61062490', ...drawing('Two encoder readings in a fixed frame',
  'A timeline marks the start and finish of a single run of duration T. The encoder supplies signed displacement d and signed endpoint velocities u and v. The slope of acceleration with time is constant but unspecified.',204,<>
  {rect(46,70,328,17,wash,ink,2)}{hatch(90,87,25,9)}{hatch(305,87,25,9)}
  {rect(155,25,108,29,wash,ink,4)}
  {hub(172,62,8)}{hub(246,62,8)}{rect(189,31,40,16,paper,gray,2)}
  {path('M200 47V70M215 47V70',1.2)}
  {Array.from({length:33},(_,i)=><g key={i}>{path(`M${50+i*10} 72v${i%4?4:9}`,1,gray)}</g>)}
  {label(210,124,'signed displacement d')}
  {arrow(32,146,394,146,ink,true,1.4)}
  {path('M66 137V155M354 137V155',1.7)}
  {label(66,177,'t = 0')}{label(354,177,'t = T')}
  {label(66,125,'u',red)}{label(354,125,'v',red)}
</>)}

export default {
  assignment:drawing('Velocity samples on the nominal pass',
    'A piecewise linear trace joins the five readings. Time in seconds and velocity in m/s are (0, 0), (2, 2.4), (5, −1.2), (6, −1.2) and (8, 0). No position samples or crossing time are supplied.',236,<>
    {axes(66,143,10,403,45,214)}{label(30,25,'m/s')}
    {guide('M66 47H142V143M66 191H294M256 143V191M294 143V191')}
    {path('M66 143L142 47L256 191H294L370 143',2.4,red)}
    {[[66,143],[142,47],[256,191],[294,191],[370,143]].map(([x,y])=><g key={x}>{circle(x,y,4,ink)}</g>)}
    {ty(66,47,'+2.4')}{ty(66,191,'−1.2')}
    {[0,2,5,6,8].map(t=><g key={t}>{tx(66+t*38,143,String(t),t===5||t===6?-12:24)}</g>)}
    {label(394,167,'s')}{label(242,222,'time from release')}
  </>),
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
