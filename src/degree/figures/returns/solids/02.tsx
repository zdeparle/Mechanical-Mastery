import {drawing,arrow,hatch,label,rect,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Coupon inside a bonded sleeve",
    "In a longitudinal section the sleeve touches both long faces of the coupon. Tension acts along the coupon axis.",172,<>
    {rect(91,66,238,40)}{hatch(126,49,168,17)}{hatch(126,106,168,17)}
    {arrow(91,86,25,86)}{arrow(329,86,395,86)}
    {label(209,30,'bonded sleeve')}{label(210,92,'coupon')}{label(345,141,'tension',red)}
  </>)
} satisfies PairDrawings
