import {drawing,arrow,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Velocity while the exposure is open",
    "The velocity record has a +40 mm/s level for the first 0.30 ms and a −20 mm/s level for the final 0.20 ms. The vertical jump is ideal.",226,<>
    {arrow(75,180,75,20,ink,false,1.3)}{arrow(75,119,398,119,ink,false,1.3)}
    {label(96,20,'mm/s',ink,'start')}
    {path('M69 39H81 M69 159H81',1.3)}
    {label(62,44,'+40',ink,'end')}{label(62,124,'0',ink,'end')}{label(62,164,'−20',ink,'end')}
    {path('M75 39H255V159H375',2.5,red)}
    {path('M75 187H375 M75 181V193 M255 173V193 M375 168V193',1.2,gray)}
    {label(165,212,'0.30 ms')}{label(315,212,'0.20 ms')}{label(341,107,'Time')}
  </>)
} satisfies PairDrawings
