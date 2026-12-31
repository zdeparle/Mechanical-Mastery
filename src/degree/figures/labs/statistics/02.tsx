import {drawing,ink,gray,wash,red,path,rect,label,span} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("One proposed order, two routes",
  "Two rows show the same proposed workload on line 1 and line 2. Each row has a 40 percent light segment and a 60 percent heavy segment. Both lines face the same order shares.",231,<>
    {label(239,26,'proposed order',ink,'middle',18)}
    {label(152,65,'light',ink,'middle',17)}
    {label(298,65,'heavy',ink,'middle',17)}
    {[81,141].map((y,i)=><g key={i}>
      {label(12,y+25,'line '+(i+1),ink,'start',17)}
      {rect(94,y,116,39,wash,ink)}
      {section([[210,y],[384,y],[384,y+39],[210,y+39]],7,gray,ink)}
      {Array.from({length:9},(_,j)=><g key={j}>
        {path('M'+(123+29*j)+' '+y+'v7 M'+(123+29*j)+' '+(y+39)+'v-7',1.1)}
      </g>)}
    </g>)}
    {path('M210 71 V191',2,red)}
    {span(94,210,215,184,'40%')}
    {span(210,384,215,184,'60%')}
  </>)
