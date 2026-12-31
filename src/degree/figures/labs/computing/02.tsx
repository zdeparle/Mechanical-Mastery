import {drawing,ink,gray,paper,wash,red,path,circle,label,arrow,span} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Where the encoder rolls over",
  "An enlarged strip of consecutive encoder codes crosses from 255 to 0 in the positive direction. The carriage can move either way. Neighboring count marks are 0.125 mm apart.",247,<>
    {label(210,23,'encoder counts',ink,'middle',17)}
    {path('M18 40 H402 V93 H18 Z',1.6,ink,paper)}
    {path('M27 48 H393 M27 85 H393',.85,gray)}
    {[253,254,255,0,1,2].map((n,i)=><g key={n}>
      {label(60+60*i,72,String(n),n===0||n===255?red:ink,'middle',18)}
      {path('M'+(60+60*i)+' 85 v16',1.55,n===0||n===255?red:ink)}
    </g>)}
    {path('M210 34 V93',2.2,red)}
    {span(180,240,137,101,'0.125 mm')}
    {path('M22 212 H398 V227 H22 Z',1.6,ink,wash)}
    {section([[22,227],[398,227],[398,235],[22,235]],7)}
    {path('M134 212 V202 H151 V168 H269 V202 H286 V212Z',1.9,ink,paper)}
    {path('M151 177 H269 M137 202 H283 M147 207 H274',.9,gray)}
    {[161,259].map(x=><g key={x}>{circle(x,190,5,wash)}{path('M'+(x-3)+' 193l6 -6',1.15)}</g>)}
    {label(210,195,'stage',ink,'middle',17)}
    {arrow(293,189,386,189,red,true)}
    {label(340,174,'+x',red,'middle',17)}
    {arrow(126,189,34,189,ink,true,1.7)}
    {label(79,174,'−x',ink,'middle',17)}
  </>)
