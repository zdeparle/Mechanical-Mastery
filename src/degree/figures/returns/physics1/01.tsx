import {drawing,arrow,label,path,rect,span,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Start mark and final encoder position",
    "The end mark lies 11 cm to the left of the start on a straight rail. A separate counter shows the total travel of 35 cm.",174,<>
    {rect(29,89,362,15)}
    {path('M111 78V115 M256 78V115',2,red)}
    {span(111,256,64,77,'11 cm')}
    {label(111,139,'end')}{label(256,139,'start')}
    {label(27,26,'counter 35 cm',ink,'start')}{arrow(259,21,381,21,ink,true,1.3)}{label(320,47,'+ right')}
  </>)
} satisfies PairDrawings
