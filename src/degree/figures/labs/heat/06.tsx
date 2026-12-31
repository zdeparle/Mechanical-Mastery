import {drawing,ink,paper,wash,gray,green,inside,path,rect,circle,label,axis,arrow,span} from '../../Ink'

export default drawing('Probe positions inside the plate',
  'Both plate faces stay at 20 °C. One probe lies at the center and the other halfway between the center and the right face. Positive x points to the right. No temperature profile or modal amplitudes are drawn.',223,<>
    {rect(42,72,336,95,wash,ink)}
    {path('M42 72 V167 M378 72 V167',3,green)}
    {axis(210,53,210,181)}
    {path('M62 119 H358',1,gray,'none','5 5')}
    {[210,294].map((x,i)=><g key={x}>
      {circle(x,119,5,paper,inside,2)}
      {path('M'+x+' 114 V93',1.2,inside)}
      {label(x,88,i?'halfway':'center',inside,'middle',16)}
    </g>)}
    {label(65,57,'20 °C',green,'middle',17)}
    {label(355,57,'20 °C',green,'middle',17)}
    {span(42,210,201,173,'10 mm')}{span(210,378,201,173,'10 mm')}
    {arrow(137,28,261,28,ink,true,1.65)}
    {label(278,34,'x',ink,'middle',19)}
    {label(105,151,'plate',ink,'middle',17)}
  </>)
