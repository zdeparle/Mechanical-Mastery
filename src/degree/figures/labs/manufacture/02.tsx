import {drawing,ink,gray,wash,red,path,circle,label,span} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Which clock starts at filling?",
  "A section of the cavity shows the metal volume and contact with the mold. The timing strip starts at the common trigger. Local filling follows after the unknown delay b. Solidification is timed from local filling.",254,<>
    {section([[26,27],[166,27],[166,48],[48,48]],7)}
    {section([[26,27],[48,48],[48,110],[26,132]],7)}
    {section([[26,132],[48,110],[216,110],[238,132]],7)}
    {section([[238,132],[216,110],[216,48],[238,27]],7)}
    {section([[193,27],[238,27],[216,48],[193,48]],7)}
    {path('M193 27 V48 H216 V110 H48 V48 H166 V27',2,red,wash)}
    {label(130,85,'volume',ink,'middle',17)}
    {path('M232 39 H289',1.25,gray)}
    {circle(232,39,2.25,ink)}
    {label(299,45,'mold',ink,'start',17)}
    {path('M217 89 H266 L280 103',1.25,red)}
    {circle(216,89,2.4,red,red)}
    {label(289,99,'contact',red,'start')}
    {label(289,121,'area',red,'start')}
    {path('M41 188 H382 M41 178 V197 M142 178 V197 M382 178 V197',1.55)}
    {label(41,166,'trigger',ink,'middle',16)}
    {label(142,166,'filling',ink,'middle',16)}
    {label(382,166,'solid',ink,'middle',16)}
    {span(41,142,233,201,'b')}
    {span(142,382,233,201,'solidification')}
  </>)
