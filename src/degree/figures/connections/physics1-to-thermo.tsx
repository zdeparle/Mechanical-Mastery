import {drawing,label,path,rect,circle,arrow,ink,red,motion,gray,wash,type PairDrawings} from '../Ink'

export default {
  b:drawing('Turbine test and steady lift','Left, the airflow enters at 10 m/s, leaves at 60 m/s and the casing loses 4.00 W. Right, a separate steady lift raises 5.00 kg at 1.20 m/s.',215,<>
    {path('M260 16V199',1,gray,'none','4 5')}
    {path('M93 74L178 45V163L93 134Z',1.7,ink,wash)}
    {rect(178,98,59,12)}
    {label(206,89,'shaft')}
    {path('M25 91H93 M25 117H93 M116 142V193 M145 152V193',1.5)}
    {arrow(25,104,86,104,motion,true)}
    {label(53,81,'10 m/s',motion)}
    {arrow(130,148,130,196,motion,true)}
    {label(152,192,'60 m/s',motion,'start')}
    {arrow(135,58,135,11,red)}
    {label(149,28,'4.00 W',red,'start')}
    {label(52,137,'1.50 g/s')}
    {circle(309,50,24)}
    {circle(309,50,10,wash)}
    {path('M333 50V128',1.8)}
    {rect(291,128,84,50,wash,ink,4)}
    {label(333,159,'5.00 kg')}
    {arrow(357,117,357,47,motion,true)}
    {label(367,27,'1.20 m/s',motion)}
  </>)
} satisfies PairDrawings
