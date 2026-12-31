import {drawing,arrow,circle,coil,label,path,rect,green,ink,inside,paper,wash} from '../../Ink'

export default drawing("Heat pump and backup heater",
  "Water reaches an inlet thermometer, the heat pump and an outlet thermometer in that order. A separate electric heater sits farther downstream. The building and buffer share the thermal connection, without a prescribed storage direction.",242,<>
    {arrow(15,97,78,97,ink,true,1.8)}
    {rect(79,62,102,70,wash,ink,3)}
    {label(130,102,'heat pump',ink,'middle',16)}
    {arrow(181,97,254,97,ink,true,1.8)}
    {[46,211].map(x=><g key={x}>
      {path('M'+x+' 97 V57',1.6,green)}
      {circle(x,46,11,paper,green)}
      {circle(x,97,2.8,green,green)}
    </g>)}
    {label(46,24,'inlet',green)}
    {label(211,24,'outlet',green)}
    {rect(255,68,72,58,paper,inside,3)}
    {coil(259,97,323,4,13,inside)}
    {label(291,54,'heater',inside)}
    {path('M327 97 H383 V156 H259 V172 M259 156 H111 V172',2)}
    {circle(259,156,3,ink)}
    {rect(57,172,108,55,wash,ink,5)}
    {label(111,194,'building')}
    {label(111,217,'10.0 kW',ink)}
    {rect(205,172,108,55,paper,inside,13)}
    {label(259,206,'buffer',inside,'middle',17)}
  </>)
