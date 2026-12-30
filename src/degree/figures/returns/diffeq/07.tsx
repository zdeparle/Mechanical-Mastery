import {drawing,circle,label,path,gray,green,paper,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Signal time and response age",
    "The response falls linearly over ages 0 to 2. The input rises linearly over times 0 to 3. The panels use the original independent coordinates.",210,<>
    {path('M206 15V194',1,gray,'none','5 5')}
    {path('M25 148H189 M49 148V28 M226 148H409 M248 148V28',1.2)}
    {path('M49 80L117 148H185',2.6,red)}{path('M248 148L350 46 M350 148H403',2.6,green)}
    {circle(49,80,3,red,red)}{circle(117,148,3,red,red)}
    {circle(350,46,3,green,green)}{circle(350,148,4,paper,green)}
    {label(78,43,'h(a)',red)}{label(35,85,'2')}{label(45,171,'0')}{label(117,171,'2')}{label(161,194,'age a')}
    {label(296,43,'u(t)',green)}{label(371,52,'3')}{label(246,171,'0')}{label(350,171,'3')}{label(318,194,'input time t')}
  </>)
} satisfies PairDrawings
