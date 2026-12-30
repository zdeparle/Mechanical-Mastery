import {drawing,arrow,circle,label,path,gray,ink,inside,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Fixed base and camera frame",
    "The camera origin C has base coordinates (80, 120) mm. Its axes turn +90° from base X and Y. The camera reads (15, 20) mm before the motion and (47, 14) mm afterward.",248,<>
    {arrow(54,206,222,206,ink,false,1.4)}{arrow(54,206,54,39,ink,false,1.4)}
    {label(239,212,'X')}{label(35,46,'Y')}{label(37,228,'O')}
    {circle(134,86,4,ink)}
    {arrow(134,81,134,20,inside,false,1.8)}{arrow(129,86,81,86,inside,false,1.8)}
    {label(150,26,'x',inside)}{label(83,72,'y',inside)}
    {label(148,91,'C',inside)}{label(90,137,'+90°',inside)}
    {path('M133 92V111H172',1.1,gray)}
    {label(177,117,'(80, 120) mm',ink,'start')}
    {label(310,155,'Camera readings',inside)}
    {label(310,183,'(15, 20) mm')}{label(310,211,'(47, 14) mm')}
  </>)
} satisfies PairDrawings
