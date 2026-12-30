import {drawing,arrow,circle,label,path,gray,ink,inside,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Target point and tool heading",
    "The base is at (0, 0) and the target tip at (180, 300) mm. The arrow denotes the unit heading (0.6, 0.8) of the final 150 mm link.",242,<>
    {arrow(85,199,247,199,ink,false,1.45)}{arrow(85,199,85,36,ink,false,1.45)}
    {label(264,204,'x')}{label(69,42,'y')}{label(85,226,'(0, 0)')}
    {circle(166,64,5,ink)}{arrow(169,60,196,24,inside,false,1.8)}
    {label(209,33,'(0.6, 0.8)',inside,'start')}
    {path('M177 64H221',1,gray)}
    {label(226,69,'(180, 300) mm',ink,'start')}
    {path('M272 137H384',7)}
    {circle(272,137,6)}{circle(384,137,6)}
    {label(328,119,'Last link')}{label(328,168,'150 mm')}
  </>)
} satisfies PairDrawings
