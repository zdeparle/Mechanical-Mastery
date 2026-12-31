import {drawing,ink,gray,paper,wash,red,path,rect,label} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Both finishes face the same lot mix",
  "Coupons with the original finish A and coating B start with comparable flaws. The proposed mix for either route is lot 1 at 35 percent, lot 2 at 45 percent and lot 3 at 20 percent. No crack growth is shown.",256,<>
    {[111,309].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      {label(0,24,i?'coating B':'finish A',ink,'middle',17)}
      {path('M-76 42 H-1 L1 50 L3 42 H76 V100 H-76Z',1.7,ink,paper)}
      {path('M1 50l2 6 -3 4 2 8',1.55,red)}
      {i===1&&path('M-76 40 H-2 M4 40 H76',2.3,gray)}
      {path('M-69 50 V93 M69 50 V93',.95,gray)}
      {path('M14 80 L3 68',1,gray)}
      {label(38,88,'flaw',red)}
    </g>)}
    {label(210,137,'target mix',ink,'middle',17)}
    {rect(30,157,360,42,paper)}
    {section([[156,157],[318,157],[318,199],[156,199]],7)}
    {rect(318,157,72,42,wash)}
    {[93,237,354].map((x,i)=><g key={i}>
      {label(x,184,'lot '+(i+1),ink,'middle',17)}
      {label(x,231,['35%','45%','20%'][i],ink,'middle',18)}
    </g>)}
  </>)
