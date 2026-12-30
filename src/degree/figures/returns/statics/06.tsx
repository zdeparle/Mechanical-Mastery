import {drawing,arrow,label,rect,span,green,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Tared rail readings",
    "The rail spans 0.60 m between supports. The measured forces are upward at both ends, 90 N on the left and 150 N on the right.",198,<>
    {rect(53,59,314,15)}{span(66,354,39,55,'0.60 m')}
    {arrow(66,134,66,76,green,true)}{arrow(354,172.67,354,76,green,true)}
    {label(86,113,'90 N',green,'start')}{label(334,144,'150 N',green,'end')}{label(210,186,'support readings')}
  </>)
} satisfies PairDrawings
