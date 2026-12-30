import {drawing,label,span,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Effective lengths in two planes",
    "Two length scales identify the independent buckling planes and their bending stiffnesses. No column restraints or deformed shapes are implied.",185,<>
    {span(61.5,358.5,140,146,'2.00 m')}{span(61.5,284.25,43,49,'1.50 m')}
    {label(172.875,76,'EI = 1350 N·m²')}{label(210,173,'EI = 2200 N·m²')}
  </>)
} satisfies PairDrawings
