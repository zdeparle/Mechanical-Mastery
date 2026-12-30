import {drawing,arrow,axis,circle,hatch,hub,label,path,rect,gray,ink,motion,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Tray and nozzle at release",
    "The bead is above the tray center. The nozzle and tray move east. The westward ejection speed is measured relative to the nozzle.",250,<>
    {rect(184,51,76,16)}{path('M184 51L165 57V61L184 67Z',1.6,ink,wash)}
    {circle(157,59,5,ink)}{axis(157,68,157,187)}
    {arrow(149,59,23,59,motion,true)}{label(85,21,'3 m/s west',motion)}{label(85,45,'in nozzle',motion)}
    {arrow(266,59,350,59,motion,true)}{label(308,44,'nozzle 2 m/s',motion)}
    {path('M170 59H182 M170 185H182 M176 59V185',1,gray)}{label(189,127,'0.80 m',ink,'start')}
    {path('M59 163V185H255V163H266V196H48V163Z',1.7,ink,wash)}
    {circle(96,204,8)}{circle(218,204,8)}
    {arrow(203,224,266,224,motion,true)}{label(192,230,'tray 1.5 m/s',motion,'end')}{label(285,230,'east',motion,'start')}
  </>),
  b:drawing("Two views of the release",
    "A passenger tosses a ball vertically relative to a moving car. A second observer stands on a stationary platform beside the track.",217,<>
    {rect(44,20,239,136,wash,ink,13)}{rect(57,33,213,99,paper,ink,6)}
    {hub(93,167,11)}{hub(237,167,11)}{path('M17 179H295',2)}
    {path('M134 91V111L122 131 M134 111L144 131 M135 100L153 91L166 91',2.5)}{circle(134,83,8,wash)}
    {circle(166,85,5,red,red)}{arrow(166,78,166,42,motion,true)}
    {label(183,65,'in car',motion,'start')}{arrow(291,51,393,51,motion,true)}
    {label(343,40,'car',motion)}
    {hatch(303,155,95,15)}{circle(350,91,9,wash)}{path('M350 100V134L337 154 M350 134L361 154 M350 113L333 124 M350 113L365 128',2.5)}{label(350,199,'platform')}
  </>)
} satisfies PairDrawings
