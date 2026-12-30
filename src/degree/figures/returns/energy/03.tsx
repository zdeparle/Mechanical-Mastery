import {drawing,arrow,label,path,rect,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Cycle and its two thermal contacts",
    "The boundary includes the two reservoir contacts. The 600 K source supplies 84 kW. The 360 K sink receives 66 kW and the shaft supplies 18 kW. The surrounding environment is at 300 K.",254,<>
    {rect(34,11,213,34,wash)}{rect(34,210,213,34,wash)}
    {label(140,34,'600 K')}{label(140,233,'360 K')}
    {path('M60 49H224V206H60Z',1.2,gray,'none','6 4')}
    {rect(83,103,114,49,paper,ink,17)}{label(140,133,'Cycle')}
    {arrow(140,45,140,102)}{arrow(140,153,140,209)}{arrow(198,128,325,128)}
    {label(129,80,'84 kW',red,'end')}{label(129,187,'66 kW',red,'end')}
    {label(242,113,'18 kW shaft',red,'start')}
    {label(325,210,'Environment')}{label(325,235,'300 K')}
  </>)
} satisfies PairDrawings
