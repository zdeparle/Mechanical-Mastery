import {drawing,ink,gray,paper,wash,red,path,rect,label,arrow} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("Who is inside the public boundary?",
  "Mobile riders and counter riders both pay a fee to one operator under the base proposal. A dashed public boundary surrounds both rider groups and the operator. The service requires additional resources.",256,<>
    {path('M14 31 H406 V190 H14Z',1.4,gray,'none','7 5')}
    {label(211,24,'public boundary',ink,'middle',17)}
    {[75,146].map((y,i)=><g key={y}>
      {rect(30,y-20,98,40,wash,ink,2)}
      {label(79,y+6,i?'counter':'mobile',ink,'middle',17)}
      {arrow(128,y,280,y,red,false,1.75)}
      {label(205,y-9,'0.50 USD',red)}
    </g>)}
    {path('M281 55 H388 V166 H281 Z',1.65,ink,paper)}
    {path('M291 68 H378 M291 153 H378',1,gray)}
    {label(335,117,'operator',ink,'middle',17)}
    {label(186,236,'extra resources',ink,'end')}
    {path('M197 230 H333 V168',1.4)}
    {tip(333,168,-90,ink)}
  </>)
