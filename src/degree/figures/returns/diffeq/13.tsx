import {drawing,hatch,label,path,rect,span,gray,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Boundary temperatures on a rod",
    "The rod is 0.40 m long. Both ends have the same fixed temperature. The drawing shows the thermal boundaries only.",163,<>
    {rect(71,62,278,31)}{hatch(50,48,21,59)}{hatch(349,48,21,59)}
    {span(71,349,145,113,'0.40 m')}{path('M60 38V22H98 M318 22H360V38',1,gray)}
    {label(210,28,'same temperature, fixed')}
  </>)
} satisfies PairDrawings
