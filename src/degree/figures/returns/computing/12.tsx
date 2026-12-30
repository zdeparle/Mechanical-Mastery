import {drawing,circle,label,path,rect,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Force and moving reference at each sample",
    "Circular markers denote the measured force. Squares identify the reference. Both are read at 0.20 s and 0.65 s. Interpolants are omitted.",218,<>
    {path('M66 14V164H287 M106 164V170 M251 164V170',1.3)}
    {circle(106,145,5,red,red)}{circle(251,33,5,red,red)}
    {rect(101,56,10,10,paper,ink)}{rect(246,84,10,10,paper,ink)}
    {label(120,151,'8 N',red,'start')}{label(120,67,'14 N',ink,'start')}
    {label(236,39,'16 N',red,'end')}{label(236,95,'12 N',ink,'end')}
    {label(106,194,'0.20 s')}{label(251,194,'0.65 s')}
    {circle(290,66,5,red,red)}{rect(285,93,10,10,paper,ink)}{label(304,72,'force',red,'start')}{label(304,104,'reference',ink,'start')}
  </>)
} satisfies PairDrawings
