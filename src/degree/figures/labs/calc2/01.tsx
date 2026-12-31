import {drawing,ink,gray,paper,wash,red,path,circle,label,arrow} from '../../Ink'

export default drawing("Two readings from the heater",
  "A power meter reads 20 W at one second and again at two seconds. No curve connects the readings. A second instrument counts energy in joules from the start of the pulse.",238,<>
    {label(109,23,'heater',ink,'middle',17)}
    {path('M17 57 H68 M17 79 H68',2)}
    {path('M15 52 H31 V62 H15 Z M15 74 H31 V84 H15 Z',1.45,ink,wash)}
    {path('M55 46 H161 Q178 46 178 68 T161 90 H55 Q41 69 55 46Z',1.7,ink,paper)}
    {path('M59 52 H161 Q172 52 172 68 T161 84 H59 Q48 68 59 52Z',.9,gray)}
    {path('M51 57 H69 M51 79 H69 M158 57 H166 V79 H158',1.4)}
    {path('M69 57 H158 M69 79 H158',1.1,gray)}
    {Array.from({length:9},(_,i)=><g key={i}>{path('M'+(72+i*10)+' 53l6 30',2,red)}</g>)}
    {path('M58 90 V127 M152 90 V127',1.15,gray,'none','4 4')}
    {[58,152].map((x,i)=><g key={x}>
      {circle(x,149,22,wash,ink,1.6)}
      {circle(x,149,18,paper,gray,1)}
      {label(x,155,i?'J':'W',ink,'middle',18)}
    </g>)}
    {label(58,196,'power',ink)}
    {label(58,217,'meter',ink)}
    {label(152,196,'energy',ink)}
    {label(152,217,'counter',ink)}
    {arrow(254,181,404,181,ink,true,1.4)}
    {arrow(254,181,254,29,ink,true,1.4)}
    {label(336,29,'power',ink,'middle',17)}
    {label(243,81,'20 W',ink,'end')}
    {path('M254 76 H262 M291 76 V183 M365 76 V183',1.15,gray,'none','4 4')}
    {[291,365].map((x,i)=><g key={x}>
      {circle(x,76,5,red,red)}
      {label(x,208,(i+1)+' s')}
    </g>)}
  </>)
