import {drawing,axis,circle,label,path,rect,span,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Parallel axes on one side",
    "The marked centroid belongs to an illustrative section of area A. Two parallel reference lines are on the same side, at 4 and 7 mm.",199,<>
    {rect(152,19,116,78,wash,ink,20)}
    {axis(92,58,338,58)}{axis(93,122,337,122)}{axis(93,170,337,170)}
    {circle(210,58,4,ink)}{label(182,42,'A')}{label(283,43,'centroid',ink,'start')}
    {path('M219 53L276 37 M102 58V122 M96 58H108 M96 122H108 M328 58V170 M322 58H334 M322 170H334',1,gray)}
    {label(88,98,'4 mm',ink,'end')}{label(344,119,'7 mm',ink,'start')}
  </>),
  b:drawing("Rectangular web and external axis",
    "A 12 mm wide, 30 mm tall solid rectangle lies above a horizontal line. The gap from the bottom edge to that line is 5 mm.",245,<>
    {rect(177,40,61.2,153)}{span(177,238.2,29,37,'12 mm')}
    {axis(53,218.5,366,218.5)}
    {path('M168 40H129 M168 193H129 M136 40V193 M246 193H282 M275 193V218.5 M269 218.5H281',1,gray)}
    {label(123,122,'30 mm',ink,'end')}{label(287,204,'5 mm',ink,'start')}
  </>)
} satisfies PairDrawings
