import {drawing,circle,hatch,label,path,rect,gray,green,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Box between the stop and platform",
    "The box rests on a horizontal platform against a stop at its left face. The taut tether runs up and to the left.",200,<>
    {hatch(34,151,351,17)}{hatch(152,100,13,51)}
    {rect(165,70,134,81,wash,ink,3)}
    {path('M207 70L71 15',2)}{circle(207,70,5)}{label(187,30,'tether')}
    {label(140,128,'stop',ink,'end')}{label(228,188,'platform')}
  </>),
  b:drawing("Inspection sled and cable rise",
    "The cable rises 3 for 4 forward from a 12 kg sled. The two load cells give a combined vertical reading of 90 N upward.",226,<>
    {rect(61,81,157,62,wash,ink,6)}{label(139,118,'12 kg')}
    {rect(44,143,189,12)}{rect(67,155,32,13)}{rect(178,155,32,13)}
    {hatch(30,168,222,13)}{label(144,209,'cells, 90 N up',green)}
    {path('M213 114L341 18',2.5)}{circle(213,114,5)}
    {path('M229 114H341V29',1,gray)}
    {label(288,137,'4 forward')}{label(353,77,'3 up',ink,'start')}
  </>)
} satisfies PairDrawings
