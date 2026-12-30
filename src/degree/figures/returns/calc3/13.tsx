import {drawing,arrow,label,path,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Oriented sides of a plane patch",
    "The two displacement vectors start at a shared corner of a parallelogram. The vertical direction is marked. Flow velocity is given separately.",241,<>
    {path('M117 177L277 117L202 33L42 93Z',1.8,ink,wash)}
    {arrow(117,177,277,117,red,true)}{arrow(117,177,42,93,red,true)}
    {label(256,166,'(2, 0, 1) m',red)}{label(84,51,'(0, 3, 0) m',red)}
    {arrow(351,168,351,38,ink,true,1.4)}{label(351,26,'up')}
    {label(215,218,'flow (1, 0, 4) m/s')}
  </>)
} satisfies PairDrawings
