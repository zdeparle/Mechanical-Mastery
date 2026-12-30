import {drawing,arrow,circle,label,path,rect,span,gray,ink,motion,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Carriage and transverse cable",
    "In plan, the carriage follows a straight eastward rail. The taut cable pulls north at the instant shown.",190,<>
    {rect(28,124,362,11)}{rect(127,104,121,50,wash,ink,5)}
    {path('M186 102V16',2)}{circle(186,104,5)}
    {arrow(186,98,186,30)}{label(173,55,'north',red,'end')}{label(201,67,'cable',ink,'start')}
    {arrow(255,103,369,103,motion,true)}{label(316,90,'east',motion)}{label(62,159,'rail')}
  </>),
  b:drawing("Attachment endpoints and constant force",
    "The final point is 0.50 m west and 0.25 m below the initial one. A constant force acts east and downward. The curved route is unspecified.",229,<>
    {circle(243,75,4,ink)}{circle(83,155,4,ink)}
    {span(83,243,29,60,'0.50 m west')}{path('M83 65V147 M102 75V155 M96 75H233 M96 155H109',1,gray)}
    {label(114,105,'0.25 m',ink,'start')}{label(114,131,'down',ink,'start')}{label(82,180,'end')}
    {label(242,102,'start')}
    {arrow(243,75,384,122)}{label(341,80,'(+18, −6) N',red)}
    {arrow(304,200,382,200,ink,true,1.2)}{arrow(304,200,304,147,ink,true,1.2)}
    {label(290,158,'up',ink,'end')}{label(353,188,'east')}
  </>)
} satisfies PairDrawings
