import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,motion,wash,type Drawing} from '../../Ink'
function launch(x:number,gap:string){
  return <>
    {rect(35,121,345,46,wash,ink,3)}
    {path('M36 124 H378',2,inside)}
    {circle(x,111,9,inside,inside)}
    {label(x,25,'1.20 kg sample',inside)}
    {path(`M${x} 36 V99`,1,gray,'none','4 4')}
    {arrow(x,70,x+30,70,motion)}
    {label(x+42,75,'+0.600 m/s',motion,'start')}
    {path('M35 119 V82 H50',1,gray)}
    {label(58,87,'Rear edge',ink,'start')}
    {arrow(51,144,221,144,motion)}
    {label(247,150,'+3.40 m/s',motion,'start')}
    {span(35,x,206,172,gap)}
  </>
}
export default {
  main:drawing("Two speeds in the laboratory",
    "The sample sits 1.400 m ahead of the rear edge on a horizontal deck. Both velocity arrows point right in the laboratory. The longer arrow belongs to the driven shuttle.",230,<>
    {launch(231,'1.400 m')}
    {label(315,112,'Driven shuttle')}
  </>),
  transfer:drawing("Short deck at first contact",
    "At first contact the sample has 1.185 m of deck behind it. The shuttle has mass 2.80 kg. The two rightward arrows show initial speeds before release at 0.300 s.",245,<>
    {launch(200.9,'1.185 m')}
    {label(301,112,'2.80 kg shuttle')}
    {label(211,233,'Drive disconnects at 0.300 s',gray)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
