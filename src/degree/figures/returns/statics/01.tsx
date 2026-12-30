import {drawing,arrow,circle,label,path,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Cable and an offset plane",
    "A straight cable runs from A to B. A separate plane at x = 125 mm is shown beyond B in this oblique view.",237,<>
    {path('M348 191L404 151V11L348 51Z',1.5,gray,wash)}
    {path('M167 94L329 136',2.6,ink)}{circle(167,94,4,paper,red,2)}{circle(329,136,4,paper,red,2)}
    {label(160,77,'A (45, 10, 56) mm')}{label(301,160,'B (105, 70, 20) mm',ink,'end')}{label(310,231,'x = 125 mm')}
    {arrow(51,185,114,185,ink,true,1.3)}{arrow(51,185,51,120,ink,true,1.3)}{arrow(51,185,93,155,ink,true,1.3)}
    {label(129,191,'x')}{label(50,113,'z')}{label(102,148,'y')}
  </>)
} satisfies PairDrawings
