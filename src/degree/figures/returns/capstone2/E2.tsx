import {drawing,arrow,circle,label,path,gray,ink,motion,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Three events on one clock",
    "On a single time axis the position is sampled at 10.0 ms, received at 10.6 ms and used at 10.8 ms. The carriage velocity is −240 mm/s throughout.",188,<>
    {arrow(27,82,394,82,ink,false,1.4)}
    {[56,278,352].map(x=><g key={x}>{path(`M${x} 73v18`,1.5)}{circle(x,82,3.5,ink)}</g>)}
    {path('M56 68V56 M278 68V56 M352 97V110',1,gray)}
    {label(56,22,'Sample')}{label(56,47,'10.0 ms')}
    {label(278,22,'Receipt')}{label(278,47,'10.6 ms')}
    {label(352,133,'10.8 ms')}{label(352,158,'Use')}
    {label(35,154,'Carriage −240 mm/s',motion,'start')}
  </>)
} satisfies PairDrawings
