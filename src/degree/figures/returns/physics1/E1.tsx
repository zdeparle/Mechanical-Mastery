import {drawing,circle,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Ruler readings at three instants",
    "Three unconnected dots locate the strip mark at the recorded times. Each dot is one reading from the same fixed ruler.",225,<>
    {path('M79 23V178H385',1.6)}
    {[42,100,158].map(y=><g key={y}>{path(`M74 ${y}H79`)}</g>)}
    {[127,231,335].map(x=><g key={x}>{path(`M${x} 178V185`)}</g>)}
    {label(67,48,'14 mm',ink,'end')}{label(67,106,'10 mm',ink,'end')}{label(67,164,'6 mm',ink,'end')}
    {circle(127,42,5,red,red)}{circle(231,100,5,red,red)}{circle(335,158,5,red,red)}
    {label(127,205,'0.2 s')}{label(231,205,'0.3 s')}{label(335,205,'0.4 s')}
  </>)
} satisfies PairDrawings
