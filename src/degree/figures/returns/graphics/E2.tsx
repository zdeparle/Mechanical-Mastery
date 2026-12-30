import {drawing,axis,circle,label,path,rect,span,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Recess beside a straight plate edge",
    "The center of the 26 mm diameter recess is 19 mm from the straight left edge. The edge and recess appear in plan.",215,<>
    {path('M91 49H335L325 80L336 116L325 146L336 200H91Z',1.5,ink,wash)}
    {circle(186,125,65)}{axis(186,30,186,208)}{axis(114,125,294,125)}
    {span(91,186,28,43,'19 mm')}{label(81,130,'edge',ink,'end')}
    {path('M231.962 79.038L286 41H314',1.3,gray)}{label(320,45,'Ø26 mm',ink,'start')}
  </>),
  b:drawing("Hole pattern before enlargement",
    "Two circular holes have a common diameter of 10 mm and center pitch of 24 mm. Only the initial pattern is shown.",195,<>
    {rect(48,58,324,124)}{axis(54,120,366,120)}
    {[114,306].map(x=><g key={x}>{circle(x,120,40)}{axis(x,59,x,171)}</g>)}
    {axis(54,120,366,120)}{span(114,306,32,58,'24 mm')}{label(210,100,'holes')}{label(210,149,'Ø10 mm')}
  </>)
} satisfies PairDrawings
