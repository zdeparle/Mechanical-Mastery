import {drawing,arrow,hatch,label,path,rect,gray,green,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("Two sensors on one stage",
  "The feedback encoder reads a scale carried by the stage. A separate probe faces the end of the same stage along the direction of travel. The labels m and y distinguish their readings.",220,<>
    {hatch(25,174,368,16,10)}
    {rect(55,156,251,18,paper)}
    {rect(82,140,47,16)}
    {rect(229,140,47,16)}
    {rect(64,86,228,54,wash,ink,3)}
    {label(178,121,'stage',ink,'middle',18)}
    {rect(73,75,207,11,paper,inside)}
    {Array.from({length:25},(_,i)=><g key={i}>{path('M'+(80+i*8)+' 77 v7',1.2,inside)}</g>)}
    {rect(139,33,58,34,wash,ink,3)}
    {path('M159 67 V72 H177 V67',1.6)}
    {label(168,22,'encoder m',inside,'middle',17)}
    {rect(337,89,49,51,wash,ink,3)}
    {rect(321,103,16,23,paper)}
    {path('M294 114 H320',2,green,'none','4 4')}
    {rect(352,140,19,34)}
    {label(356,75,'probe y',green,'middle',17)}
    {arrow(42,58,101,58,motion,true)}
    {label(72,46,'travel',motion)}
    {label(210,211,'fixed bed',gray)}
  </>)
