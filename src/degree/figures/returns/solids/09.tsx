import {drawing,arrow,coil,hatch,label,rect,ink,motion,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Prop with a settling base",
    "The prop is just touching the beam before loading. A downward arrow by its base gives only the imposed settlement. The beam is drawn undeformed.",226,<>
    {rect(58,22,304,17)}{label(75,61,'beam')}
    {rect(180,39,60,8)}
    <g transform="translate(210 47) rotate(90)">{coil(0,0,101,6,18)}</g>
    {hatch(148,148,124,15)}{label(242,101,'5 kN/mm',ink,'start')}
    {arrow(286,148,286,203,motion,true)}{label(301,181,'0.50 mm',motion,'start')}{label(210,190,'base')}
  </>)
} satisfies PairDrawings
