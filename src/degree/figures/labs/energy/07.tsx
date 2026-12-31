import {drawing,arrow,circle,label,path,rect,green,ink,inside,paper,red,wash} from '../../Ink'

export default drawing("Gas paths and separate boiling streams",
  "Hot gas splits between banks A and B. A separate working fluid passes through each bank at 200 °C. The two gas outlet probes lie upstream of the junction. A third probe samples the mixed stack.",264,<>
    {path('M19 132 H81 V68 H149 M81 132 V196 H149 M219 68 H317 V196 H219 M317 132 H402',2.3)}
    {arrow(21,132,67,132,ink,true)}
    {arrow(95,68,140,68,ink,true)}
    {arrow(95,196,140,196,ink,true)}
    {arrow(347,132,402,132,ink,true)}
    {circle(81,132,3,ink)}
    {circle(317,132,3,ink)}
    {label(45,93,'gas',ink)}
    {label(45,119,'400 °C',red)}
    {[68,196].map((y,i)=><g key={y} transform={'translate(184 '+y+')'}>
      {rect(-35,-27,70,54,wash,ink,3)}
      <g transform={i?'scale(1 -1)':undefined}>
        {path('M0 47 V14 H-22 V0 H22 V-14 H0 V-45',2.2,inside)}
        {arrow(0,-27,0,-50,inside,true,1.7)}
      </g>
      {path('M86 0 V-15',1.6,green)}
      {circle(86,-24,9,paper,green)}
      {circle(86,0,2.6,green,green)}
      {label(-69,-17,'bank '+(i?'B':'A'),ink)}
      {label(76,25,'outlet',green)}
    </g>)}
    {label(235,25,'200 °C',inside)}
    {label(234,247,'200 °C',inside)}
    {path('M363 132 V111',1.6,green)}
    {circle(363,102,9,paper,green)}
    {circle(363,132,2.6,green,green)}
    {label(365,159,'stack',green,'middle',17)}
  </>)
