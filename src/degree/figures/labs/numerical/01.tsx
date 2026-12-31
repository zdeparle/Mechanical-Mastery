import {drawing,ink,gray,paper,red,path,circle,label,arrow,span} from '../../Ink'

export default drawing("One pulse on two clocks",
  "The upper counter measures from boot. At the first pulse it reads B, or 2 to the power 53 nanoseconds. The lower counter starts at that pulse. A later pulse at B plus d reads d on the second clock. Both marks show exact counter times before conversion.",245,<>
    {label(210,24,'B = 2⁵³ ns',ink,'middle',19)}
    {path('M46 49 V213 M298 49 V213',1.2,gray,'none','4 4')}
    {[86,186].map((y,i)=><g key={i}>
      {arrow(20,y,399,y,ink,true,1.45)}
      {label(64,y-19,i?'from first pulse':'from boot',ink,'start',17)}
      {Array.from({length:10},(_,k)=><g key={k}>
        {path('M'+(46+36*k)+' '+(y-7)+'v14',1.25)}
      </g>)}
      {circle(46,y,4,paper,ink,2)}
      {circle(298,y,4,red,red,2)}
      {label(46,y+29,i?'0':'B',ink,'middle',18)}
      {label(298,y+29,i?'d':'B + d',red,'middle',18)}
    </g>)}
    {span(334,370,58,78,'1 ns')}
    {label(210,238,'before export',gray)}
  </>)
