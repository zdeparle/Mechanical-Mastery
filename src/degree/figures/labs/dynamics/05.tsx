import {drawing,ink,paper,wash,gray,path,rect,label,arrow,hatch} from '../../Ink'

export default drawing('Puck, pad and motion track',
  'The puck sits just above the horizontal contact pad in this side view. A separate track at the right reads puck motion. The vertical reference points upward. The drawing gives no contact or rebound readings.',210,<>
    {rect(51,141,205,30,wash,ink,5)}
    {rect(90,171,127,18,paper,ink)}
    {hatch(42,189,223,10,12)}
    {rect(111,73,85,34,wash,ink,6)}
    {label(154,96,'puck',ink,'middle',18)}
    {label(153,162,'pad',ink,'middle',17)}
    {label(154,185,'gauge',gray,'middle',15)}
    {path('M284 39 V187 M291 39 V187',1.5)}
    {Array.from({length:10},(_,i)=><g key={i}>{path('M292 '+(42+16*i)+'h'+(i%3===0?13:7),1.15)}</g>)}
    {path('M198 90 H283',1.1,gray,'none','4 4')}
    {label(355,83,'motion',ink,'middle',17)}
    {label(355,105,'track',ink,'middle',17)}
    {arrow(65,114,65,44,ink,true,1.6)}
    {label(69,32,'+ upward',ink,'middle',17)}
  </>)
