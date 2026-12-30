import {drawing,circle,label,path,rect,span,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Hardness stations on an end-quenched bar",
    "One reading is located from the quenched end and the other from the opposite end. The two reference dimensions sit above the 80 mm bar.",208,<>
    {rect(45,72,328,39)}
    {path('M45 72V111',4,red)}
    {circle(90.1,91.5,4,ink)}{circle(188.5,91.5,4,ink)}
    {span(45,90.1,40,63,'11 mm')}{span(188.5,373,40,63,'45 mm')}
    {path('M90.1 99V119 M188.5 99V119',1,gray)}
    {label(90,140,'51 HRC')}{label(188,140,'39 HRC')}
    {span(45,373,189,171,'80 mm')}
    {label(22,168,'quenched',red,'start')}
  </>)
} satisfies PairDrawings
