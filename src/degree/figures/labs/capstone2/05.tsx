import {drawing,arrow,axis,hatch,label,path,rect,gray,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("Encoder and moving optical head",
  "The encoder and optical head travel along positive X above a fixed drawing. The encoder advances at 50 mm/s. The small double arrow labels the relative motion q of the optical head without choosing a vibration phase.",233,<>
    {path('M25 70 H395 V83 H25 Z',1.6,ink,wash)}
    {Array.from({length:26},(_,i)=><g key={i}>{path('M'+(34+14*i)+' 71 v7',1,gray)}</g>)}
    {rect(152,31,112,38,paper,ink,2)}
    {label(208,55,'encoder',ink,'middle',17)}
    {arrow(278,52,393,52,motion)}
    {label(334,39,'+X 50 mm/s',motion)}
    {path('M183 83 V122 H233 V83',1.7,ink)}
    {rect(144,122,128,38,wash,inside,3)}
    {label(208,146,'optical head',inside,'middle',16)}
    {rect(188,160,40,13,paper,inside)}
    {axis(208,174,208,195)}
    {path('M156 104 H260',1.5,inside)}
    {path('M166 100 L156 104 L166 108 M250 100 L260 104 L250 108',1.7,inside)}
    {label(284,108,'q',inside,'middle',18)}
    {hatch(39,195,338,10,10)}
    {label(208,226,'fixed drawing',ink,'middle',17)}
  </>)
