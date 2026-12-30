import {drawing,arrow,circle,hub,label,path,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pivoted arm in the plane",
    "The arm runs from a pivot at the origin to a load point at (3, 4) cm. No particular force has been applied.",216,<>
    {arrow(121,166,361,166,ink,true,1.4)}{arrow(121,166,121,18,ink,true,1.4)}
    {path('M121 166L217 38',21)}{path('M121 166L217 38',17,wash)}
    {hub(121,166,13)}{circle(217,38,6)}{label(231,43,'(3, 4) cm',ink,'start')}
    {label(121,199,'pivot')}{label(376,172,'x')}{label(102,26,'y')}
  </>),
  b:drawing("Pivot and load pin from one survey mark",
    "In an x-right, y-up view the pin is at (50, 120) mm and the pivot is at (130, 50) mm. A cable pulls down and right from the pin.",239,<>
    {arrow(58,191,390,191,ink,true,1.4)}{arrow(58,191,58,22,ink,true,1.4)}
    {label(394,216,'x')}{label(39,33,'y')}{circle(58,191,3,ink)}{label(30,221,'survey mark',ink,'start')}
    {hub(214,131,12)}{label(236,137,'pivot (130, 50) mm',ink,'start')}
    {circle(118,47,6,wash)}{label(135,42,'pin (50, 120) mm',ink,'start')}
    {arrow(118,47,190,143)}{label(183,98,'(+60, −80) N',red,'start')}
  </>)
} satisfies PairDrawings
