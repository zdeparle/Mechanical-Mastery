import {drawing,arrow,circle,label,path,gray,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two fixed positive charges",
    "Both point charges are positive. The left one is four times the right one. Only the two fixed locations on the line are marked.",170,<>
    {path('M28 86H392',1.2,gray)}
    {circle(78,86,14,paper,red)}{circle(342,86,14,paper,red)}
    {path('M70 86H86 M78 78V94 M334 86H350 M342 78V94',2,red)}
    {label(210,33,'positive charges')}{label(78,134,'left')}{label(342,134,'right')}{label(206,157,'left is four times right')}
  </>),
  b:drawing("Electric field observation point",
    "On a rightward x axis the positive charges lie at −0.30 m and +0.20 m. The observation point is at the origin between them.",163,<>
    {arrow(23,83,382,83,ink,true,1.4)}{label(397,90,'x')}
    {circle(58,83,8,red,red)}{circle(338,83,8,red,red)}{circle(226,83,4,ink)}
    {label(58,51,'+2.0 nC',red)}{label(338,51,'+1.0 nC',red)}
    {label(58,125,'−0.30 m')}{label(338,125,'+0.20 m')}{label(226,125,'origin')}
  </>)
} satisfies PairDrawings
