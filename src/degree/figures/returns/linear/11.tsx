import {drawing,arrow,label,green,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Directions of the original modes",
    "The unscaled vectors u and v begin at the origin. Each arrow shows a mode vector itself, before the initial weights or update factors are applied.",227,<>
    {arrow(45,143,375,143,ink,true,1.4)}{arrow(140,215,140,15,ink,true,1.4)}
    {label(388,150,'x')}{label(123,26,'y')}
    {arrow(140,143,194,35,red,true)}{arrow(140,143,194,197,green,true)}
    {label(212,39,'u = (1, 2)',red,'start')}{label(212,202,'v = (1, −1)',green,'start')}
  </>)
} satisfies PairDrawings
