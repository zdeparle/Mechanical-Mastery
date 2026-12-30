import {drawing,arrow,hatch,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Extension observed across frame and gauge",
    "In this schematic the gauge and the compliant frame are in the same load path. The instrument observes their total extension under 8 kN.",189,<>
    {hatch(45,50,13,62)}{rect(58,65,77,32)}{rect(135,55,13,52)}
    {path('M148 61H175L188 74H267L280 61H308V101H280L267 88H188L175 101H148Z',1.7,ink,wash)}
    {arrow(308,81,386,81)}{label(347,61,'8 kN',red)}
    {label(96,87,'frame')}{label(227,35,'80 mm gauge')}{path('M188 43V67 M267 43V67',1,gray)}
    {path('M58 119V149 M308 111V149 M58 143H308',1,gray)}
    {label(187,170,'total extension 0.140 mm')}
  </>)
} satisfies PairDrawings
