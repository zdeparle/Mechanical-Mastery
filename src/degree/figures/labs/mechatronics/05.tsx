import {drawing,ink,gray,paper,red,path,circle,label,arrow,span} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("Packet order at the receiver",
  "Time increases to the right on each clock. A is sampled before B, but B arrives first. The controller chooses from received packets, then uses the selected position 0.20 ms later. Only event order is shown.",242,<>
    {label(13,27,'sensor clock S',ink,'start',17)}
    {arrow(19,74,400,74,ink,true,1.4)}
    {arrow(19,156,400,156,ink,true,1.4)}
    {label(12,189,'clock T',ink,'start',17)}
    {path('M52 74 L202 156',1.9)}
    {path('M115 74 L148 156',6,paper)}
    {path('M115 74 L148 156',2,red,'none','6 4')}
    {tip(195,152,28.7,ink)}{tip(145,148,68)}
    {[[52,202],[115,148]].map(([s,t],i)=><g key={i}>
      {circle(s,74,4,i?red:ink,i?red:ink)}
      {circle(t,156,4,i?red:ink,i?red:ink)}
      {label(s,59,i?'B':'A',i?red:ink,'middle',18)}
      {label(t,183,i?'B':'A',i?red:ink,'middle',18)}
    </g>)}
    {label(175,211,'receipt',gray)}
    {path('M283 113 V192 M368 113 V192',1.2,gray,'none','5 3')}
    {label(283,103,'select',ink)}
    {label(368,103,'use',ink)}
    {span(283,368,215,192,'0.20 ms')}
    {label(399,26,'event order',gray,'end',16)}
  </>)
