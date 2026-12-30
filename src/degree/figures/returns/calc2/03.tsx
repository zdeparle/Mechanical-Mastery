import {drawing,arrow,axis,circle,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Path along a circular profile",
    "The follower travels along the upper arc from the station x = −2 cm to x = 2 cm. The profile radius is 4 cm. The angle of travel is unmarked.",218,<>
    {path('M70 163A140 140 0 0 1 350 163',1.6)}
    {path('M140 41.756A140 140 0 0 1 280 41.756',3.8,red)}
    {axis(140,42,140,182)}{axis(280,42,280,182)}
    {arrow(44,163,382,163,ink,true,1.4)}{label(396,169,'x')}
    {circle(210,163,4,ink)}{circle(140,41.756,4,red,red)}{circle(280,41.756,4,red,red)}
    {path('M210 163L98 79',1,gray)}{label(76,72,'R4 cm')}
    {label(140,204,'−2 cm')}{label(280,204,'2 cm')}
  </>)
} satisfies PairDrawings
