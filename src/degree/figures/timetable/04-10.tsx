import {drawing,ink,paper,inside,path,rect,label,arrow} from '../Ink'

export default drawing('Coil and clamp after disconnection',
  'The source is removed. The coil carries 1 A initially and has inductance 10 mH. Current enters the positive terminal of the opposing 10 V clamp.',206,<>
    {path('M95 60 V48 H300 V74 M95 140 V163 H300 V133',1.85)}
    {path('M95 60 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20',2.2)}
    {arrow(146,48,217,48,inside)}
    {label(185,29,'1 A initially',inside)}
    {label(78,108,'10 mH',ink,'end')}
    {rect(253,74,94,59,paper,ink,3)}
    {label(300,110,'Clamp')}
    {label(281,63,'+')}
    {label(281,155,'−')}
    {label(359,109,'10 V',inside,'start')}
    {label(198,191,'Source removed')}
  </>)
