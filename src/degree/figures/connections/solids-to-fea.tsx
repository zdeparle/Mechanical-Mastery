import {drawing,arrow,circle,label,path,gray,ink,inside,paper,wash,type PairDrawings} from '../Ink'

export default {
  a:drawing("Calibration in element A",
    "In the common axes, the highlighted edge slopes down to the right. The given normal n crosses it upward and to the right into B. The listed stress components are the readings in A.",239,<>
    {path('M84 34L32 170L244 154Z',1.6,ink,wash)}
    {path('M84 34L244 154',3,inside)}
    {label(94,130,'A')}{label(206,113,'B')}
    {arrow(164,94,200,46,inside,true)}
    {label(151,25,'n = (0.6, 0.8)',inside)}
    {arrow(24,72,57,72,gray,true,1.3)}{arrow(24,72,24,27,gray,true,1.3)}
    {label(51,60,'x')}{label(40,31,'y')}
    {label(321,50,'Reading in A')}
    {label(268,80,'σₓ = 50 MPa',ink,'start')}{label(268,110,'σᵧ = −10 MPa',ink,'start')}
    {label(268,140,'τₓᵧ = +20 MPa',ink,'start')}
    {label(79,211,'Edge 50 mm',inside)}{label(312,211,'Thickness 3 mm')}
  </>),
  b:drawing("Shared edge in the second trial",
    "Two triangles A and B meet on the highlighted straight edge. The small circles locate its endpoints. The arrow shows the prescribed direction from A into B in the common axes.",242,<>
    {path('M124 53L82 190L284 173Z',1.6,ink,wash)}
    {path('M124 53L326 36L284 173Z',1.6)}
    {label(147,150,'A')}{label(277,85,'B')}
    {path('M124 53L284 173',3,inside)}
    {circle(124,53,5,paper,inside,2)}{circle(284,173,5,paper,inside,2)}
    {arrow(204,113,240,65,inside,true)}
    {label(227,22,'n = (0.6, 0.8)',inside)}
    {arrow(38,111,86,111,gray,true,1.3)}{arrow(38,111,38,63,gray,true,1.3)}
    {label(93,101,'x')}{label(38,53,'y')}
    {path('M258 153.5L327 141',1,inside)}
    {label(335,146,'50 mm',inside,'start')}
    {label(210,224,'Bracket thickness 3 mm')}
  </>)
} satisfies PairDrawings
