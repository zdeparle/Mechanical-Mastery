import {drawing,arrow,circle,label,path,rect,gray,green,ink,inside,paper,wash} from '../../Ink'

export default drawing("Pressure taps on a parallel loop",
  "The pump sends water to two parallel branches. The taps on each side of a terminal span its valve and load together. Each branch returns to the same header. Arrows give the direction of water travel.",267,<>
    {path('M38 47 H110 V141 H235 M110 47 H235 M287 47 H349 V141 H287 M349 141 H384 V221 H38 V47',2)}
    {circle(110,47,3,ink)}{circle(349,141,3,ink)}
    {[47,141].map((y,i)=><g key={y} transform={'translate(0 '+y+')'}>
      {path('M180 -10 L215 10 V-10 L180 10 Z',1.7,ink,wash)}
      {rect(235,-16,52,32,paper,ink)}
      {path('M151 0 V38 H213 M249 38 H311 V0',1.3,green)}
      {circle(151,0,2.6,green,green)}{circle(311,0,2.6,green,green)}
      {circle(231,38,18,paper,green)}
      {label(231,44,'Δp',green)}
      {label(261,6,i?'B':'A',inside,'middle',17)}
      {arrow(116,0,143,0,ink,true,1.8)}
    </g>)}
    {label(194,24,'valve')}
    {label(271,24,'terminal')}
    {path('M43 103 H71 L109 66',1,gray)}
    {label(73,122,'branch',ink,'middle',15)}
    {arrow(293,221,222,221,ink,true)}
    {circle(119,221,21,paper,ink,1.8)}
    {path('M130 203 L98 221 L130 239 Z',1.6,ink,wash)}
    {label(119,188,'pump',ink,'middle',17)}
    {label(210,251,'200 kPa baseline',gray)}
  </>)
