import {drawing,arrow,axis,label,path,rect,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Beam attachment and incoming shear",
    "The shear reading applies just to the left of the attachment. At the marked station an upward force acts with a counterclockwise couple.",197,<>
    {rect(24,127,372,21)}
    {path('M31 127L21 135L31 141L21 148 M396 127L386 135L396 141L386 148',1.4)}
    {axis(198,108,198,167)}{label(190,188,'−1.2 kN',ink,'end')}
    {arrow(226,127,226,22)}{label(210,57,'2.7 kN',red,'end')}
    {path('M319 80A25 25 0 1 0 294 105',2,red)}{path('M298 105L288 100V110Z',1,red,red)}{label(306,36,'0.4 kN·m',red)}
    {path('M266 89L236 114',1,gray)}
  </>)
} satisfies PairDrawings
