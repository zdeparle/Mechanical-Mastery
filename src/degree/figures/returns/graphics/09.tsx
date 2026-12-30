import {drawing,axis,label,rect,span,ink,paper,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Slot pair on the initial plate",
    "The plate starts at x = 0. Two slots are centered as a pair. The initial right slot is at 61 mm and the pitch is 34 mm.",208,<>
    {rect(43,60,308,94)}
    {[137.5,256.5].map(x=><g key={x}>{rect(x-14,73,28,68,paper,ink,14)}{axis(x,49,x,166)}</g>)}
    {span(137.5,256.5,32,51,'34 mm')}{span(43,256.5,188,159,'61 mm')}
    {label(57,114,'x = 0',ink,'start')}
  </>)
} satisfies PairDrawings
