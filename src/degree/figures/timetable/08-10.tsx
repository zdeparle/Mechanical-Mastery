import {drawing,arrow,label,path,gray,ink,inside,wash} from '../Ink'

export default drawing("Survey plane in the wake",
  "The outlined plane is transverse to the air stream. The shaded patch denotes the measured area where the speed is 8 m/s. The surrounding flow has the undisturbed stream speed. The patch shape is schematic.",244,<>
  {path('M146 67L270 16V177L146 228Z',1.5,gray)}
  {path('M175 103L241 75V141L175 169Z',1.8,inside,wash)}
  {arrow(27,114,126,114,ink,true)}
  {arrow(208,122,340,122,inside,true,1.9)}
  {label(74,98,'10 m/s')}
  {label(308,106,'8 m/s',inside)}
  {label(363,136,'Wake',inside)}
  {path('M238 141L296 182H322',1,inside)}
  {label(337,209,'0.050 m²',inside)}
  {arrow(278,41,375,41,gray,true,1.5)}
  {label(327,26,'10 m/s')}
</>)
