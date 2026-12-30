import {drawing,arrow,hatch,hub,label,path,rect,ink,motion,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Cart at first and last bumper contact",
    "The 0.60 kg cart moves right at first contact and left at separation. The drive points right at each end of the 80 ms interval.",252,<>
    {[79,188].map(y=><g key={y}>
      {path(`M30 ${y+25}H340`,2)}
      {rect(206,y-24,111,32,wash,ink,5)}{label(262,y-3,'0.60 kg')}
      {hub(227,y+16,8)}{hub(298,y+16,8)}{rect(317,y-26,23,51,wash,ink,3)}
      {hatch(340,y-47,14,72)}
    </g>)}
    {arrow(207,38,311,38,motion,true)}{label(190,42,'+3.0 m/s',motion,'end')}
    {arrow(277,148,225,148,motion,true)}{label(209,153,'−1.5 m/s',motion,'end')}
    {arrow(177,71,205,71)}{label(164,77,'drive 1 N',red,'end')}
    {arrow(65,180,205,180)}{label(134,202,'drive 5 N',red)}
    {label(210,242,'contact interval 80 ms')}
  </>)
} satisfies PairDrawings
