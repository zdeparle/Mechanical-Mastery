import {drawing,ink,paper,wash,inside,path,rect,label,hatch,coil} from '../../Ink'

export default drawing('Carriage calibration',
  'The sketch places one carriage at the calibrated zero of spring force. A pointer marks that reading on the fixed scale. Each simulated carriage uses this reference. The diagram shows no turning points or damping mechanism.',218,<>
    {hatch(24,29,15,108,10)}
    {coil(39,97,206,7,13)}
    {rect(206,65,117,64,wash,ink,3)}
    {path('M79 133 H391',2)}
    {path('M123 164 H391',1.4)}
    {Array.from({length:17},(_,i)=><g key={i}>{path('M'+(137+15*i)+' 164 v'+(i%4===0?13:7),1.2)}</g>)}
    {path('M249 132 H265 L257 159 Z',1.5,inside,paper)}
    {label(266,104,'carriage',ink,'middle',18)}
    {label(126,65,'spring',ink,'middle',18)}
    {label(68,170,'scale',ink,'middle',17)}
    {label(257,200,'+1.500 mm',inside,'middle',17)}
    {label(270,42,'calibration',inside,'middle',17)}
  </>)
