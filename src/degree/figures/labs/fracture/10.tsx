import {drawing,ink,gray,paper,red,path,circle,label,arrow} from '../../Ink'

export default drawing("Calendar time and time in service",
  "Two example specimens enter at different calendar times. One observation ends at a leak. The other ends at the common shutdown at hour 100. Both operating-age scales start at installation.",247,<>
    {arrow(30,53,403,53,ink,true,1.5)}
    {path('M364 44 V214',1.2,gray,'none','5 4')}
    {label(34,33,'calendar time',ink,'start',17)}
    {label(365,33,'100 h',ink,'middle',17)}
    {[87,162].map((y,i)=>{
      const x=i?155:67,exit=i?364:251
      return <g key={i}>
        {path('M'+x+' '+(y+10)+'H'+exit,2)}
        {circle(x,y+10,5,paper,ink,1.7)}
        {label(x,y+37,'age 0',ink)}
        {i?path('M356 164 L372 180 M372 164 L356 180',1.8,red):circle(exit,y+10,5,ink,ink,1)}
      </g>
    })}
    {label(68,82,'installation',ink,'middle',16)}
    {label(251,82,'leak',ink,'middle',16)}
    {label(350,153,'shutdown',red,'middle',16)}
    {label(210,233,'illustrative order only',gray)}
  </>)
