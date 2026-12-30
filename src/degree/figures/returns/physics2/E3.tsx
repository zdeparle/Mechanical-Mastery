import {drawing,arrow,circle,label,path,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Panel with an oriented normal",
    "An illustrative rectangular panel is seen obliquely. The chosen normal points outward from the marked face. The flow is specified separately.",225,<>
    {path('M94 83L246 197L326 167L174 53Z',1.6,ink,wash)}
    {arrow(210,125,277.5,35,ink,true)}
    {label(270,23,'(0.6, 0, 0.8)')}{label(177,103,'0.8 m²')}{circle(210,125,3,ink)}
    {label(33,219,'flow (2, 5, −4) m/s',red,'start')}
  </>)
} satisfies PairDrawings
