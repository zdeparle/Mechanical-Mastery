import {drawing,coil,hatch,label,rect,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Elastic head and contact in series",
    "In the idealized axial model, a 120 N/mm positioning head bears against a contact with stiffness 60 N/mm. The elements are shown at first touch.",188,<>
    {rect(34,62,29,85,wash)}
    {coil(63,104,184,6,13)}
    {rect(184,75,17,58,paper)}{rect(201,75,17,58,wash)}
    {coil(218,104,347,6,13)}
    {hatch(347,62,19,85)}
    {label(122,38,'Head')}{label(122,64,'120 N/mm')}
    {label(282,38,'Contact')}{label(282,64,'60 N/mm')}
    {label(201,170,'First touch')}
  </>)
} satisfies PairDrawings
