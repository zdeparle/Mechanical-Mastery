import {drawing,arrow,label,path,rect,gray,inside,wash,type Figures} from '../Ink'

export default {
  'assignment':drawing("A stricter pole requirement",
    "In the complex s plane the dashed boundary is 0.5 per second left of the imaginary axis. The requirement places all poles strictly on the shaded side. No closed-loop poles have been plotted.",232,<>
    {rect(27,34,212,150,wash,wash)}
    {path('M239 24V195',1.7,inside,'none','5 4')}
    {arrow(28,119,404,119,gray,true,1.3)}
    {arrow(292,193,292,21,gray,true,1.3)}
    {label(122,77,'Required side',inside)}
    {label(239,213,'−0.5',inside)}
    {label(302,140,'0')}
    {label(348,25,'Im s',gray)}
    {label(365,145,'Re s',gray)}
    {label(119,165,'s⁻¹',gray)}
  </>),
} satisfies Figures
