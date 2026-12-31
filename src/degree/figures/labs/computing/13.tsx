import {drawing,ink,gray,paper,wash,red,path,circle,label,span} from '../../Ink'
import {section,tip} from '../../LabLines'

export default drawing("What the batch timer includes",
  "A single timing interval includes preparation and a sequence of x accepted parts. Warm and cold starts are distinct conditions. A break in the strip leaves the batch count unspecified.",244,<>
    {label(102,23,'warm start',ink,'middle',17)}
    {label(307,23,'cold start',ink,'middle',17)}
    {[102,307].map((x,i)=><g key={i}>
      {circle(x,65,24,wash,ink,1.7)}
      {circle(x,65,20,paper)}
      {path('M'+(x-5)+' 40v-7h10v7',1.4)}
      {path('M'+x+' 49v4m-16 12h4m12 16v-4m16-12h-4',1.1)}
      {path('M'+x+' 65V53',1.6,gray)}
      {circle(x,65,2.3,ink)}
    </g>)}
    {path('M102 89 V102 H307 V89 M204 102 V121',1.3,gray)}
    {tip(204,121,90,gray)}
    {path('M20 137 H279.6 M291.6 137 H400 M20 180 H269.4 M281.4 180 H400 M20 137 V180 M400 137 V180',1.6)}
    {section([[20,137],[112,137],[112,180],[20,180]],8)}
    {label(66,164,'setup',ink)}
    {[141,195,249,322,376].map(x=><g key={x}>
      {circle(x,158.5,15,wash,ink)}
      {circle(x,158.5,10,paper,gray,1)}
      {circle(x,158.5,6,paper,ink,1.5)}
    </g>)}
    {path('M281 131l-13 55 M293 131l-13 55',1.5)}
    {label(251,203,'x accepted parts',red,'middle',17)}
    {span(20,400,229,180,'y · elapsed seconds')}
  </>)
