import {drawing,arrow,circle,hatch,label,path,rect,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Lighting head and wall bracket",
    "A bracket projects from a wall. A thin vertical cable links its tip to the eye on top of the lighting head.",188,<>
    {hatch(48,12,18,160)}
    {rect(66,22,12,68)}{path('M78 84L164 37H146L78 73Z',1.5,ink,wash)}{rect(78,25,184,12)}
    {circle(247,43,5)}{path('M247 48V106',2)}
    {circle(247,110,6)}{rect(224,115,46,17,wash,ink,3)}{path('M224 132L192 163H302L270 132Z',1.8,ink,wash)}
    {rect(189,163,116,7)}{label(277,36,'bracket',ink,'start')}{label(268,82,'cable',ink,'start')}{label(319,162,'head',ink,'start')}
  </>),
  b:drawing("Clamp over a pair of blocks",
    "A vertical clamp applies 14 N to the upper 3 kg block. The 5 kg block below it sits on a horizontal bench.",184,<>
    {hatch(52,141,316,19)}{rect(109,96,202,45)}{rect(142,60,136,36)}
    {rect(185,52,50,8)}{arrow(210,11,210,51)}{label(228,35,'14 N',red,'start')}
    {label(210,84,'3 kg')}{label(210,124,'5 kg')}{label(326,134,'bench',ink,'start')}
  </>)
} satisfies PairDrawings
