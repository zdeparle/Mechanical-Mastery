import {drawing,arrow,circle,coil,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Prescribed node between two neighbors",
    "The left, middle and right nodes have signed displacements −0.10, +0.20 and +0.50 mm, with right positive. The two connecting springs are 40 and 70 N/mm. An applied +6 N load acts at the prescribed middle node.",225,<>
    {arrow(29,32,91,32,ink,false,1.5)}{label(101,38,'Positive',ink,'start')}
    {coil(58,125,210,6,12)}{coil(210,125,362,6,12)}
    {[58,210,362].map(x=><g key={x}>{circle(x,125,5,ink)}</g>)}
    {label(132,97,'40 N/mm')}{label(296,97,'70 N/mm')}
    {path('M210 120V55',1.35,gray,'none','4 4')}
    {arrow(210,55,300,55)}{label(257,37,'+6 N',red)}
    {label(58,168,'−0.10 mm')}{label(210,168,'+0.20 mm')}{label(362,168,'+0.50 mm')}
    {label(210,198,'Prescribed',gray)}
  </>)
} satisfies PairDrawings
