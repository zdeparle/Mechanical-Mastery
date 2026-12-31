import {drawing,ink,paper,wash,gray,path,rect,circle,label} from '../../Ink'

export default drawing('Pieces from one molding run',
  'Cavities A and B occupy separate positions in the mold. Each supplies a group of four pieces during the run. The symbols identify the sources only. Their sizes and positions convey no pitch readings.',225,<>
    {rect(30,40,150,158,wash,ink,7)}
    {[78,158].map((y,i)=><g key={y}>
      {rect(67,y-25,76,50,paper,ink,8)}
      {label(105,y+6,i?'B':'A',ink,'middle',18)}
      {path('M185 '+y+' H236',1.1,gray,'none','5 4')}
      {Array.from({length:4},(_,j)=><g key={j}>
        {rect(243+41*j,y-17,30,34,wash,ink,5)}
        {circle(258+41*j,y,5)}
      </g>)}
    </g>)}
    {label(105,25,'cavities',ink,'middle',17)}
    {label(319,25,'pieces',ink,'middle',17)}
    {label(319,118,'same run',gray,'middle',16)}
  </>)
