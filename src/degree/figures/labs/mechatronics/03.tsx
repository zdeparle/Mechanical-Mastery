import {drawing,label,path,rect,span,gray,ink,inside,wash} from '../../Ink'

export default drawing("Nominal decoder pitch",
  "A strip laid out in decoder distance begins in state 00. Each transition advances the nominal decoder by 10 µm. After the state sequence 01, 11, 10 and 00 it has counted one 40 µm pitch. The marks show assigned distances only.",205,<>
    {span(46,374,42,90,'one cycle, 40 µm')}
    {rect(46,90,328,21,wash,ink)}
    {['00','01','11','10','00'].map((s,i)=><g key={i}>
      {path('M'+(46+82*i)+' 85 v32',2,inside)}
      {label(46+82*i,139,s,inside,'middle',18)}
    </g>)}
    {path('M46 87 V74 H128 V87',1.3,gray)}
    {path('M53 71 L46 74 L53 77 M121 71 L128 74 L121 77',1.3,gray)}
    {label(87,67,'10 µm',ink)}
    {label(210,180,'nominal decoder distance',ink,'middle',18)}
  </>)
