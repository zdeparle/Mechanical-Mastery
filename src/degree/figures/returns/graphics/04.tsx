import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,motion,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Hole centers in the fixture",
    "The fixture holds a pair of holes on a pitch of 35 mm. The arrows indicate its allowable horizontal translation, greatly exaggerated.",205,<>
    {rect(39,57,342,79,wash,ink,10)}
    {circle(105,96,24)}{circle(315,96,24)}{axis(66,96,354,96)}
    {axis(105,46,105,130)}{axis(315,46,315,130)}{span(105,315,30,45,'35 mm')}
    {label(210,84,'fixture')}
    {arrow(122,166,48,166,motion,true)}{arrow(298,166,372,166,motion,true)}{label(210,171,'up to 0.08 mm',motion)}
  </>),
  b:drawing("Parallel slots dimensioned from one datum",
    "The nominal slot centers are located from the same left datum. Each specified tolerance belongs to a separate centerline.",239,<>
    {rect(57,65,350,104)}
    {rect(147,79,24,76,paper,ink,12)}{rect(357.8,79,24,76,paper,ink,12)}
    {axis(159,48,159,188)}{axis(369.8,46,369.8,188)}
    {span(57,369.8,32,59,'46.00 ± 0.09 mm')}
    {path('M57 177V205 M159 190V205 M57 200H180',1,gray)}
    {label(191,206,'15.00 ± 0.06 mm',ink,'start')}{label(68,125,'datum',ink,'start')}
  </>)
} satisfies PairDrawings
