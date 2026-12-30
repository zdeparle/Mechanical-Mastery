import {drawing,arrow,axis,circle,hub,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Bolt and applied force",
    "A downward force is applied at the right of a plate. The circular mounting bolt is to the left in the same plane.",164,<>
    {rect(59,78,302,63,wash,ink,17)}{hub(95,109,21)}
    {axis(61,109,372,109)}{label(95,52,'bolt')}{path('M95 60V74',1,gray)}
    {arrow(318,16,318,107)}{label(300,51,'force',red,'end')}{circle(318,109,3,ink)}
  </>),
  b:drawing("Alternative positions of the same force",
    "The original rightward force lies above y = 0. The revised position lies below. These are separate models of a 420 N force.",198,<>
    {arrow(98,177,98,12,ink,true,1.5)}{label(70,20,'y')}
    {axis(96,125,390,125)}{label(86,131,'0',ink,'end')}
    {path('M94 35H199 M94 155H199',1,gray,'none','4 4')}
    {label(83,46,'+60 mm',ink,'end')}{label(83,161,'−20 mm',ink,'end')}
    {arrow(199,35,376,35)}{label(149,26,'original')}{label(296,26,'420 N',red)}
    {arrow(199,155,376,155)}{label(149,180,'revised')}{label(296,180,'420 N',red)}
  </>)
} satisfies PairDrawings
