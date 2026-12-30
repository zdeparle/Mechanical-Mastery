import {drawing,arrow,axis,circle,label,green,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Instantaneous fields in a plane wave",
    "At the same instant E points along positive y and B points along negative x. The two arrows share a common start point. Their lengths are schematic.",212,<>
    {axis(205,135,366,135)}{axis(205,135,205,181)}
    {arrow(205,135,205,25,red)}{arrow(205,135,70,135,green)}
    {label(222,43,'E along +y',red,'start')}{label(122,117,'B along −x',green)}
    {circle(205,135,3,ink)}{label(347,159,'+x')}
  </>)
} satisfies PairDrawings
