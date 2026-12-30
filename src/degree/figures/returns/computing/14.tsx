import {drawing,label,path,span,gray,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Drive meter through a descent",
    "The first and last intervals draw power. The intervening interval returns power. The graph shows meter magnitudes with the direction named separately.",215,<>
    {path('M44 21V144H390 M44 144V151 M155 144V151 M303 144V151 M377 144V151',1.3)}
    {path('M44 54H155 M155 59H303 M303 134H377',2.7,red)}
    {path('M155 54V144 M303 59V144 M377 134V144',1,gray,'none','4 4')}
    {label(98,42,'90 W')}{label(229,47,'85 W')}{label(340,120,'10 W')}
    {label(98,87,'draw')}{label(229,92,'return')}{label(340,92,'draw')}
    {label(32,151,'0')}{span(44,155,191,156,'3 s')}{span(155,303,191,156,'4 s')}{span(303,377,191,156,'2 s')}
  </>)
} satisfies PairDrawings
