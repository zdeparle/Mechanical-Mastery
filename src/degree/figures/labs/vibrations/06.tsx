import {drawing,ink,paper,wash,gray,inside,path,rect,label,axis} from '../../Ink'

export default drawing('Two planes and two probes',
  'A simulated rotor is viewed from the side. Each end has its own displacement probe and a nearby correction plane. The sketch labels each location. It leaves the size, phase and direction of the responses unspecified.',210,<>
    {rect(31,111,358,33,wash,ink,4)}
    {[111,309].map((x,i)=><g key={x}>
      {rect(x-13,73,26,109,paper,ink,4)}
      {axis(x,62,x,190)}
      {label(x+(i?-62:62),64,i?'second':'first',inside,'middle',16)}
      {label(x+(i?-62:62),86,'plane',inside,'middle',16)}
      {path('M'+x+' 70h'+(i?-26:26),1.1,inside)}
    </g>)}
    {[61,359].map(x=><g key={x}>
      {rect(x-14,54,28,29,wash,ink,3)}
      {path('M'+(x-7)+' 83 v13 h14 v-13',1.75)}
      {path('M'+x+' 34 V54 M'+x+' 96 V111',1,gray,'none','4 4')}
      {label(x,25,'probe',ink,'middle',17)}
    </g>)}
    {axis(13,127.5,407,127.5)}
    {label(210,168,'rotor',ink,'middle',18)}
  </>)
