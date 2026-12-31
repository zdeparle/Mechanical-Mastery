import {drawing,arrow,hatch,label,path,rect,span,gray,ink,inside,motion} from '../../Ink'

export default drawing("One sampled face of the plate",
  "Flow is along increasing x from the leading edge. The sampled band extends 0.200 m across the face, normal to the flow. The shaded portion is a generic interval from a to b. Neither its measured force nor its actual location is given.",235,<>
    {path('M374 58 H76 V193 H374',1.9)}
    {path('M374 58 l6 16 l-11 24 l11 24 l-11 24 l11 24 l-6 23',1.6,gray)}
    {path('M76 81 H376 M76 170 H376',1.1,gray,'none','6 4')}
    {hatch(192,81,68,89,10)}
    {rect(192,81,68,89,'none',inside)}
    {arrow(81,34,242,34,motion,true,2)}
    {label(157,25,'10.0 m/s',motion,'middle',17)}
    {label(260,39,'+x',motion)}
    <g transform="translate(0 251) rotate(-90)">
      {span(81,170,45,73,'0.200 m')}
    </g>
    {label(317,132,'plate',ink,'middle',18)}
    {label(192,188,'a',inside,'middle',17)}
    {label(260,188,'b',inside,'middle',17)}
    {label(89,221,'x = 0',ink)}
    {path('M76 193 V204',1.2,gray)}
    {label(252,221,'leading edge at left',gray)}
  </>)
