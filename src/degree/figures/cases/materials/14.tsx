import {drawing,arrow,coil,hatch,label,path,rect,ink,inside,motion,paper,red,type Drawing} from '../../Ink'
const strap=<>
 {hatch(17,50,16,139)}
 {rect(33,41,14,159,paper,ink)}
 {rect(315,41,14,159,paper,ink)}
 {path('M47 76 H104 M246 76 H315',1.7,inside)}
 {coil(104,76,246,7,10,inside)}
 {label(172,53,'Fibres 18% · 48 GPa',inside)}
 {coil(47,157,165,5,10)}
 {path('M165 157 H200 M200 140 V174 M186 135 H245 V179 H186 M245 157 H315',1.8)}
 {label(106,130,'3.00 GPa')}
 {label(239,122,'10800 GPa·s')}
 {label(171,200,'Matrix')}
</>
export default {
  main:drawing("Strap held at a fixed extension",
    "Rigid grips link a parallel fibre spring and a matrix branch. A spring and a dashpot lie in series within the matrix. The right grip advances 0.840 mm, then holds position for 90 min.",252,<>
    {strap}
    {arrow(315,36,393,36,motion)}
    {label(341,23,'0.840 mm',motion)}
    {label(210,238,'Hold extension for 90 min')}
  </>),
  transfer:drawing("Strap under sustained tension",
    "The same parallel branches join the grips. The right grip now maintains an axial force giving a mean stress of 26.64 MPa. The gauge section starts unloaded and the hold lasts 90 min.",252,<>
    {strap}
    {arrow(331,112,400,112,red)}
    {label(363,97,'Pull',red)}
    {label(210,238,'Mean stress 26.64 MPa for 90 min')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
