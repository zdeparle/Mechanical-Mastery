import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,arrow,hatch} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Compression and the sample grid",
  "Positive x points into the stop. Force on each branch is recorded at the same displacement. Each coarse point has a matching point on the finer grid, from zero to 8 mm.",249,<>
    {hatch(373,39,18,83)}
    {rect(194,52,179,58,wash,ink,7)}
    {path('M201 58 H366 M201 104 H366',1,gray)}
    {rect(143,72,34,16,paper)}
    {section([[177,37],[194,37],[194,125],[177,125]],6)}
    {arrow(30,62,156,62,red,false,1.85)}
    {label(88,45,'compression',red,'middle',16)}
    {arrow(157,104,30,104,ink,true,1.7)}
    {label(89,125,'return')}
    {label(106,87,'+x',red)}
    {label(282,86,'stop')}
    {[162,202].map((y,j)=><g key={j}>
      {path('M106 '+y+'H378',1.15,ink)}
      {label(23,y+6,j?'fine':'coarse',ink,'start',17)}
      {Array.from({length:9},(_,i)=><g key={i}>
        {(!j&&i%2===0||!!j)&&circle(106+34*i,y,4.5,i%2?red:paper,i%2?red:ink)}
        {!j&&i%2===0&&path('M'+(106+34*i)+' 170v24',.95,gray,'none','3 4')}
      </g>)}
    </g>)}
    {label(106,232,'0')}
    {label(378,232,'8 mm')}
    {label(245,232,'displacement x')}
  </>)
