import {drawing,arrow,circle,label,path,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Clockwise rectangular traverse",
    "The probe follows the perimeter with x between 0 and 3 and y between 0 and 4. Arrows indicate the stated clockwise travel.",235,<>
    {arrow(122,190,337,190,ink,true,1.4)}{arrow(122,190,122,13,ink,true,1.4)}
    {label(352,197,'x')}{label(103,22,'y')}
    {path('M122 190V46H230V190Z',2,red)}
    {arrow(166,46,202,46,red,true)}{arrow(230,84,230,127,red,true)}
    {arrow(200,190,162,190,red,true)}{arrow(122,155,122,104,red,true)}
    {label(107,212,'0')}{label(230,214,'3')}{label(103,52,'4')}{label(251,94,'clockwise',ink,'start')}
  </>),
  b:drawing("Probe directions on two circles",
    "Both paths were measured clockwise. The outer reading is −19 and the inner reading is −4. The two radii are illustrative.",223,<>
    {circle(137,111,96,wash)}{circle(137,111,51,paper)}
    {path('M127 10L137 15L127 20 M127 55L137 60L127 65',2.1,ink)}
    {path('M220.138 63L244 74H271 M188 111H250V153H270',1,gray)}
    {label(278,80,'outer −19',ink,'start')}{label(278,159,'inner −4',ink,'start')}
    {label(278,115,'clockwise',ink,'start')}
  </>)
} satisfies PairDrawings
