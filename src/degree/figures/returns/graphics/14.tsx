import {drawing,arrow,axis,label,path,ink,motion,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Axis limits about a moving target",
    "A common target moves right. The horizontal bars show the permitted axis locations relative to the shifted target, on an enlarged scale.",234,<>
    {axis(182,11,182,71)}{axis(242,13,242,211)}{arrow(182,39,242,39,motion,true)}
    {label(261,42,'0.012 mm',motion,'start')}{label(168,46,'old',ink,'end')}{label(260,67,'target',ink,'start')}
    {path('M157 100H327 M157 91V109 M327 91V109',2.5)}
    {path('M137 174H347 M137 165V183 M347 165V183',2.5)}
    {label(112,106,'bore',ink,'end')}{label(112,180,'pin',ink,'end')}
    {label(226,131,'±0.017 mm',ink,'end')}{label(226,211,'±0.021 mm',ink,'end')}
  </>)
} satisfies PairDrawings
