import {drawing,ink,paper,wash,inside,path,rect,circle,label,arrow} from '../../Ink'

export default drawing('Shared event, separate clocks',
  'A single event reaches two independent timestamp channels simultaneously. The signal branches to logger A and logger B, each with its own clock origin.',191,<>
    {rect(26,66,109,57,wash,ink,7)}
    {label(80,101,'event',ink,'middle',18)}
    {path('M135 94.5 H189 V48 H250 M189 94.5 V141 H250',1.7)}
    {circle(189,94.5,3.2,ink)}
    {[48,141].map((y,i)=><g key={y}>
      {rect(250,y-28,142,56,paper,ink,5)}
      {label(321,y+6,i?'logger B':'logger A',ink,'middle',18)}
    </g>)}
    {arrow(206,48,250,48,inside,false,1.6)}
    {arrow(206,141,250,141,inside,false,1.6)}
  </>)
