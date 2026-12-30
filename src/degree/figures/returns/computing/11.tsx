import {drawing,circle,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Current readings on the logger clock",
    "The current readings are +2 A at 0 s, −2 A at 0.5 s and +6 A at 2.5 s. The time axis uses one scale for both intervals.",224,<>
    {path('M82 13V183 M82 135H379',1.4)}
    {path('M77 33H82 M77 101H82 M77 169H82 M138 131V140 M362 131V140',1,gray)}
    {label(68,39,'+6 A',ink,'end')}{label(68,107,'+2 A',ink,'end')}{label(68,175,'−2 A',ink,'end')}{label(66,141,'0')}
    {circle(82,101,5,red,red)}{circle(138,169,5,red,red)}{circle(362,33,5,red,red)}
    {label(82,205,'0 s')}{label(138,205,'0.5 s')}{label(362,205,'2.5 s')}
  </>),
  b:drawing("Pump samples before interpolation",
    "Only the recorded samples are shown, at 0, 1 and 5 seconds. The middle reading is 6 L/s. Both endpoint readings are zero.",181,<>
    {path('M85 20V137H385 M81 32H85 M140 133V143 M360 133V143',1.4)}
    {label(72,38,'6 L/s',ink,'end')}{label(72,143,'0 L/s',ink,'end')}
    {circle(85,137,5,red,red)}{circle(140,32,5,red,red)}{circle(360,137,5,red,red)}
    {label(85,168,'0 s')}{label(140,168,'1 s')}{label(360,168,'5 s')}
  </>)
} satisfies PairDrawings
