import {drawing,arrow,label,path,rect,span,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Moving head above a moving scale",
    "The read head moves right and the sinusoidal scale moves left in the same lab frame. Adjacent scale crests are 60 μm apart.",208,<>
    {rect(93,47,89,29,wash,ink,3)}{label(137,67,'head')}
    {arrow(189,61,321,61,motion,true)}{label(254,42,'+0.33 m/s',motion)}
    {path(Array.from({length:351},(_,i)=>(i?'L':'M')+(42+i)+' '+Number((104-18*Math.sin(i*Math.PI/50)).toFixed(3))).join(''),1.8)}
    {span(67,167,159,89,'60 μm')}
    {arrow(323,144,263,144,motion,true)}{label(293,177,'−0.15 m/s',motion)}
  </>)
} satisfies PairDrawings
