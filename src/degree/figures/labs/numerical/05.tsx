import {drawing,ink,gray,paper,wash,red,path,circle,label,arrow} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Flow command and pressure taps",
  "Flow q passes from the pump through a test section. Separate taps on either side feed the differential pressure gauge. The drive accepts commands spaced by 0.01 L/min. The target drop is 12.000 kPa.",252,<>
    {path('M6 132 H396 M6 163 H396',1.6)}
    {section([[98,125],[395,125],[395,132],[98,132]],6)}
    {section([[98,163],[395,163],[395,170],[98,170]],6)}
    {path('M211 132 H267 Q267 141 246 141 H231 Q211 141 211 132 Z M211 163 H267 Q267 154 246 154 H231 Q211 154 211 163 Z',1.4,ink,wash)}
    {path('M153 131 V60 H211 M328 131 V60 H269',5,paper)}
    {path('M153 131 V60 H211 M328 131 V60 H269',1.5)}
    {circle(240,60,29,wash,ink,1.8)}
    {circle(240,60,24,paper,gray,.9)}
    {label(240,66,'Δp',red,'middle',18)}
    {label(200,48,'+',ink)}{label(280,48,'−',ink)}
    {label(240,23,'target drop 12.000 kPa',red,'middle',17)}
    {arrow(167,147,201,147,red,false,1.7)}
    {arrow(346,147,388,147,red,false,1.7)}
    {label(367,107,'q',red,'middle',20)}
    {path('M35 164 L19 202 H106 L93 164',1.7,ink,wash)}
    {circle(63,147,42,wash,ink,1.9)}
    {circle(63,147,36,paper)}
    {path('M42 120 L98 147 L42 174 Z',1.6,ink,wash)}
    {label(64,227,'pump',ink,'middle',17)}
    {label(270,219,'step 0.01 L/min',ink,'middle',17)}
  </>)
