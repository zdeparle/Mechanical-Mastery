import {drawing,type PairDrawings,ink,red,gray,path,label,arrow} from '../../Ink'

export default {
  a:drawing('Two opposite impulse events',
    'Rightward impulse is drawn upward in this signed record. The first impulse is +0.60 N·s. The second is −0.60 N·s, half a natural period later. No motion is plotted.',218,<>
      {arrow(28,104,391,104,ink,true,1.5)}
      {arrow(85,104,85,36,red,false,2.4)}
      {arrow(287,104,287,172,red,false,2.4)}
      {label(102,46,'+0.60 N·s',red,'start',18)}
      {label(269,159,'−0.60 N·s',red,'end',18)}
      {label(368,88,'time',ink,'middle',17)}
      {label(112,90,'rightward',red,'start',16)}
      {label(302,151,'leftward',red,'start',16)}
      {path('M85 111 V196 H287 V179',1,gray)}
      {path('M94 193 L85 196 L94 199 Z M278 193 L287 196 L278 199 Z',1,ink,ink)}
      {label(186,187,'half a period',ink,'middle',16)}
    </>)
} satisfies PairDrawings
