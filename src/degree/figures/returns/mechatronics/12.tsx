import {drawing,arrow,label,path,gray,ink,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Index and stop on a calibrated axis",
    "The index is at x = −1.20 mm. The stage stops at x = −0.52 mm with count 8260. Encoder count increases toward positive x at one count per 4 μm. The origin lies to the right of both positions.",196,<>
    {arrow(23,97,394,97,ink,false,1.5)}
    {path('M45 83V111 M215 83V111 M345 83V111',1.5)}
    {label(45,65,'Index')}{label(215,39,'Stop')}{label(215,65,'Count 8260')}
    {label(52,134,'−1.20 mm')}{label(215,134,'−0.52 mm')}
    {label(345,134,'0')}{label(398,81,'x')}
    {label(213,178,'One count per 4 μm',gray)}
  </>)
} satisfies PairDrawings
