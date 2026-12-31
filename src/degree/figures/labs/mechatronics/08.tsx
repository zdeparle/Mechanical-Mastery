import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,span} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("A winding under pulsed current",
  "The coil is the heated part of the motor. The four equal intervals make one 16-second cycle. The two current pulses and the two rest intervals may be arranged in different orders. No temperature response is drawn.",243,<>
    {path('M59 39 H192 L207 53 V108 L192 122 H59 L44 108 V53Z',1.7,ink,paper)}
    {section([[44,53],[59,39],[192,39],[207,53]],6)}
    {section([[44,108],[207,108],[192,122],[59,122]],6)}
    {rect(29,74,199,13,wash)}
    {rect(58,60,132,40,paper,ink,5)}
    {path('M67 66 H181 M67 94 H181',.9,gray)}
    {Array.from({length:12},(_,i)=><g key={i}>{path('M'+(74+9*i)+' 59 l5 43',2,red)}</g>)}
    {path('M159 62 L225 28 H254',1.2,red)}
    {circle(159,62,2.4,red,red)}
    {label(264,33,'winding',red,'start',17)}
    {label(127,26,'motor',ink)}
    {label(245,93,'ambient air',gray,'start')}
    {[0,1,2,3].map(i=><g key={i}>
      {rect(42+84*i,149,84,34,paper)}
      {label(84+84*i,172,'4 s',ink,'middle',17)}
    </g>)}
    {span(42,378,222,187,'16 s cycle')}
  </>)
