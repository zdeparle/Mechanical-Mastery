import {drawing,arrow,circle,label,path,rect,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Noise at the position reading",
    "The forward loop has real gain L = 9. Motion x returns to the sensor summing point, where noise n of peak amplitude 0.050 mm enters. The resulting reading is returned to the negative input.",225,<>
    {label(19,74,'0')}{arrow(30,68,68,68,ink,false,1.5)}
    {circle(83,68,14)}{label(52,54,'+')}{label(65,103,'−')}
    {arrow(97,68,161,68,ink,false,1.5)}
    {rect(162,44,103,48)}{label(214,74,'L = 9')}
    {arrow(265,68,393,68,ink,false,1.5)}{circle(337,68,3,ink)}{label(338,51,'x')}
    {path('M337 71V144H270',1.5)}{arrow(270,144,228,144,ink,false,1.5)}
    {circle(213,144,14)}{label(243,131,'+')}{label(195,176,'+')}
    {path('M199 144H83V123',1.5)}{arrow(83,123,83,83,ink,false,1.5)}
    {arrow(213,203,213,159,red)}
    {label(226,202,'n, 0.050 mm peak',red,'start')}
  </>)
} satisfies PairDrawings
