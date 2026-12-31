import {drawing,arrow,axis,circle,hatch,label,path,rect,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("Axial mesh connectivity",
  "Five axial elements connect six nodes in a straight chain. Only the left node is fixed. The arrow marks the positive axis. This view gives connectivity alone. Spacings are schematic.",190,<>
    {hatch(22,50,19,82,9)}
    {rect(41,84,334,18,wash,ink)}
    {axis(12,93,404,93)}
    {[41,108,174,241,308,375].map(x=><g key={x}>
      {path('M'+x+' 83 v20',1.6,ink)}{circle(x,93,5.5,paper,inside,2)}
    </g>)}
    {path('M108 119 V126 H375 V119',1.3,gray)}
    {label(241,147,'free nodes',inside,'middle',17)}
    {label(43,155,'fixed',ink,'middle',17)}
    {arrow(260,50,374,50,ink,true,1.6)}
    {label(317,39,'+ right',ink,'middle',17)}
    {label(60,61,'axial bar',ink,'start',17)}
    {label(209,180,'EA = 20,000 kN',gray,'middle',17)}
  </>)
