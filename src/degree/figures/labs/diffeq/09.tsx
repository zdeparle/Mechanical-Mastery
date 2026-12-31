import {drawing,ink,gray,paper,wash,red,path,rect,label,arrow} from '../../Ink'

export default drawing("Two state variables in the regulator",
  "Forward flow q enters a pressure chamber from the left. The outlet restriction has conductance c. Its flow is c times the chamber pressure p. The two states belong to one instant.",224,<>
    {path('M18 95 H152 M18 123 H152 M253 95 H397 M253 123 H397',1.7)}
    {[69,276].map(x=><g key={x}>
      {rect(x,87,12,44,paper)}
      {path('M'+(x+4)+' 88 V130 M'+(x+8)+' 88 V130',.85,gray)}
    </g>)}
    {path('M143 95 V66 Q143 42 195 42 Q247 42 247 66 V95 H260 V123 H247 V156 Q247 178 195 178 Q143 178 143 156 V123 H131 V95Z',2,ink,paper)}
    {path('M144 66 Q195 85 246 66 M144 156 Q195 137 246 156',1.15,gray)}
    {path('M151 80 V138 M155 84 V134 M239 80 V138',.85,gray)}
    {arrow(20,109,62,109,red,false,1.7)}
    {arrow(88,109,126,109,red,false,1.7)}
    {label(44,79,'q',red,'middle',20)}
    {label(195,119,'p',red,'middle',25)}
    {path('M302 95 L335 123 V95 L302 123Z',1.7,ink,wash)}
    {path('M318.5 109 V73 M304 73 H333 M304 77 H333',1.65)}
    {label(319,56,'c',ink,'middle',19)}
    {arrow(346,109,394,109,ink,false,1.7)}
    {label(369,79,'cp',ink,'middle',18)}
    {label(73,163,'inlet',ink,'middle',17)}
    {label(344,163,'outlet',ink,'middle',17)}
    {label(195,206,'pressure',ink,'middle',17)}
  </>)
