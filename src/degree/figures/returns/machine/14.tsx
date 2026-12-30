import {drawing,axis,circle,label,path,gray,ink,paper,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Two spans at the pitch circle",
    "A belt wraps around a pulley with pitch radius 25 mm. In this schematic view the spans leave tangentially. Reversal can change which span carries the higher tension.",220,<>
    {circle(136,111,77,wash)}
    {circle(136,111,56,paper,gray,1.2)}{circle(136,111,19)}
    {path('M388 34H136A77 77 0 0 0 136 188H388',3.2)}
    {axis(35,111,241,111)}{axis(136,17,136,204)}
    {path('M136 111L137 111L190.45 56.55M181 60L190.45 56.55L187 66Z M191 56L201 46H246 M193 163H257',1.25,gray)}
    {label(253,57,'25 mm',ink,'start')}{label(264,168,'Pitch circle',ink,'start')}
    {label(373,22,'Span A',ink,'end')}{label(373,211,'Span B',ink,'end')}
  </>)
} satisfies PairDrawings
