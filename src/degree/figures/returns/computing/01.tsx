import {drawing,label,path,span,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Two settings of an injector",
    "The injector holds 9 L/min for 4 s, then 3 L/min for 16 s. The graph marks interval lengths rather than absolute times.",210,<>
    {path('M103 16V148H396',1.4)}
    {path('M103 40H159 M159 112H383',2.5,red)}
    {path('M159 40V148 M103 112H159 M383 112V148',1,gray,'none','4 4')}
    {label(91,46,'9 L/min',ink,'end')}{label(91,118,'3 L/min',ink,'end')}{label(91,155,'0')}
    {span(103,159,190,152,'4 s')}{span(159,383,190,152,'16 s')}
  </>)
} satisfies PairDrawings
