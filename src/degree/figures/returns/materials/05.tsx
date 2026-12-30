import {drawing,circle,label,path,rect,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Depths below the same surface convention",
    "The first threshold is 0.45 mm below the surface after 4 h. The second test asks about 1.35 mm from its surface. No profiles are drawn.",177,<>
    {rect(90,41,297,34)}{rect(90,103,297,34)}
    {path('M90 33V83 M90 95V145',3)}
    {label(90,23,'surface')}{label(73,64,'4 h',ink,'end')}{label(69,126,'test',ink,'end')}
    {circle(171,58,5,red,red)}{circle(333,120,5,red,red)}
    {label(186,64,'0.45 mm',red,'start')}{label(320,126,'1.35 mm',red,'end')}
    {path('M384 41L393 50L382 60L393 69L384 75 M384 103L393 112L382 122L393 131L384 137',1.6)}
  </>)
} satisfies PairDrawings
