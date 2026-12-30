import {drawing,arrow,circle,label,path,gray,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Observation between two wires",
    "The transverse view has x right and y up. Both currents emerge from the page. The observation point is at x = 0.04 m on the line of centers.",212,<>
    {arrow(40,111,391,111,ink,true,1.2)}{arrow(58,163,58,23,ink,true,1.2)}
    {label(34,34,'y')}{label(400,136,'x')}
    {[58,334].map(x=><g key={x}>{circle(x,111,15,paper,red)}{circle(x,111,4,red,red)}</g>)}
    {circle(150,111,4,ink)}{label(78,78,'3 A',red,'start')}{label(334,78,'4 A',red)}
    {label(73,152,'0')}{label(150,152,'0.04 m')}{label(334,152,'0.12 m')}
    {label(213,198,'both currents +z out',red)}
  </>),
  b:drawing("Cross section through two parallel wires",
    "One current comes out of the page and the other enters it. The segment of interest lies between the two wires in this transverse view.",168,<>
    {label(210,28,'equal opposite currents')}{path('M74 80H346',1,gray,'none','6 4')}
    {circle(74,80,21,paper,red,2)}{circle(74,80,5,red,red)}
    {circle(346,80,21,paper,red,2)}{path('M336 70L356 90 M356 70L336 90',2.4,red)}
    {label(74,130,'out',red)}{label(346,130,'in',red)}{label(210,65,'joining line')}{label(210,151,'wires in section')}
  </>)
} satisfies PairDrawings
