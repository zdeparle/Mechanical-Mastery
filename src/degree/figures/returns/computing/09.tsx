import {drawing,arrow,axis,label,rect,green,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two tared sensors below a rigid bar",
    "The sensors read upward at the two marked stations. The coordinate origin lies between them. The unknown load location is omitted.",208,<>
    {rect(36,61,350,24)}{rect(62,85,24,8)}{rect(338,85,24,8)}
    {axis(166,29,166,106)}
    {arrow(74,138,74,94,green,true)}{arrow(350,182,350,94,green,true)}
    {label(101,125,'80 N',green,'start')}{label(328,156,'160 N',green,'end')}
    {label(74,46,'−0.20 m')}{label(166,22,'0')}{label(350,46,'+0.40 m')}
  </>)
} satisfies PairDrawings
