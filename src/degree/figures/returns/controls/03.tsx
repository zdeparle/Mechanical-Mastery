import {drawing,arrow,circle,label,path,rect,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Disturbance on a stage input",
    "The reference r and negative position feedback enter the first summing point. The gain K produces u. The +8 N disturbance adds to u before the stage P. Position x is fed back directly.",215,<>
    {label(20,101,'r')}{arrow(32,95,61,95,ink,false,1.4)}
    {circle(76,95,14)}{label(47,83,'+')}{label(61,135,'−')}
    {arrow(90,95,119,95,ink,false,1.4)}{rect(120,74,60,42)}{label(150,101,'K')}
    {arrow(180,95,222,95,ink,false,1.4)}{label(199,83,'u')}
    {circle(237,95,14)}{label(214,121,'+')}{label(255,70,'+')}
    {arrow(237,37,237,80,red)}{label(237,25,'+8 N',red)}
    {arrow(251,95,280,95,ink,false,1.4)}{rect(281,74,60,42)}{label(311,101,'P')}
    {arrow(341,95,395,95,ink,false,1.4)}{circle(365,95,3,ink)}{label(365,80,'x')}
    {path('M365 98V173H76V147',1.4)}{arrow(76,147,76,110,ink,false,1.4)}
  </>),
  b:drawing("Displacement added before sensing",
    "With command zero, the negative feedback signal returns from the disturbed physical output. The displacement d enters at the summing point downstream of the controller C and the plant P.",193,<>
    {label(17,94,'0')}{arrow(29,88,55,88,ink,false,1.4)}
    {circle(70,88,14)}{label(42,76,'+')}{label(54,128,'−')}
    {arrow(84,88,113,88,ink,false,1.4)}{rect(114,67,55,42)}{label(141.5,94,'C')}
    {arrow(169,88,198,88,ink,false,1.4)}{rect(199,67,55,42)}{label(226.5,94,'P')}
    {arrow(254,88,290,88,ink,false,1.4)}{circle(305,88,14)}
    {label(281,115,'+')}{label(324,65,'+')}
    {arrow(305,35,305,73,red)}{label(305,22,'d',red)}
    {arrow(319,88,397,88,ink,false,1.4)}{circle(347,88,3,ink)}
    {label(368,45,'Output')}
    {path('M347 91V159H70V140',1.4)}{arrow(70,140,70,103,ink,false,1.4)}
  </>)
} satisfies PairDrawings
