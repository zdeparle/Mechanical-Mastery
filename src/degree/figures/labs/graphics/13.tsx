import {drawing,ink,paper,wash,gray,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Recess and land contacts',
  'A center recess lies between two raised lands. Probes contact the lands at −12 and +12 mm and the recess at the center. Positive height points up. The vertical scale is enlarged.',212,<>
    {path('M40 94 H151 V138 H269 V94 H380 V173 H40 Z',1.85,ink,wash)}
    {[87,210,333].map((x,i)=><g key={x}>
      {path('M'+x+' 52V'+(i===1?133:89),1.7,inside)}
      {circle(x,i===1?133:89,5,paper,inside,1.8)}
      {label(x,33,['−12 mm','center','+12 mm'][i],ink,'middle',17)}
    </g>)}
    {label(90,122,'land',ink,'middle',17)}
    {label(332,122,'land',ink,'middle',17)}
    {label(210,163,'recess',ink,'middle',17)}
    {arrow(22,154,22,73,ink,true,1.65)}
    {label(22,61,'+',ink,'middle',18)}
    {label(210,198,'fixed positions',gray,'middle',16)}
  </>)
