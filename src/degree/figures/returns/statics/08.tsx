import {drawing,arrow,hub,label,path,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Forces on the common pin",
    "The given A force is directed down and right from the pin. The given B force points up and left. The third action is unspecified.",212,<>
    {arrow(165,126,333,182)}{arrow(165,126,102,14)}{hub(165,126,9)}
    {label(184,37,'B (−90, +160) N',red,'start')}{label(397,144,'A (+240, −80) N',red,'end')}
    {label(137,133,'pin',ink,'end')}
  </>),
  b:drawing("Pin shared by members and a cable",
    "A cable attaches directly to the pin where the two frame members meet. The member angles in this side view are illustrative.",196,<>
    {path('M33 146L208 91L354 161',22)}{path('M33 146L208 91L354 161',18,wash)}
    {path('M208 91L330 14',2.2)}{hub(208,91,20)}
    {label(166,70,'pin')}{label(319,67,'cable',ink,'start')}{path('M309 59L285 44',1,gray)}
    {label(207,180,'frame members')}{path('M121 174L104 143 M283 174L296 152',1,gray)}
  </>)
} satisfies PairDrawings
