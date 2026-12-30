import {drawing,arrow,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Trigger and integration gate",
    "The trigger rises before the integration gate opens. A delay of 0.35 ms separates the rising edges. The gate then remains open for 0.50 ms during a constant +80 mm/s scan.",218,<>
    {path('M112 94H144V64H167',2)}
    {path('M112 157H235V127H365V157H386',2,red)}
    {path('M144 40V56 M235 40V119 M365 40V119',1,gray,'none','4 4')}
    {path('M144 38H365 M144 32V44 M235 32V44 M365 32V44',1.2,gray)}
    {label(189.5,27,'0.35 ms')}{label(300,27,'0.50 ms')}
    {label(102,85,'Trigger',ink,'end')}{label(102,148,'Gate',red,'end')}
    {arrow(112,185,386,185,ink,false,1.3)}{label(249,208,'Time')}
  </>)
} satisfies PairDrawings
