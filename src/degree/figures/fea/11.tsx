import {drawing,arrow,circle,hatch,label,path,rect,gray,ink,inside,paper,red,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two thermal links and a tip heater",
    "The left end is held at 80 °C. The insulated-sided rod has conductance 2 W/K. At the right end, a 5 W heater shares a node with a convection film connected to a 20 °C room.",219,<>
    {rect(44,93,194,48)}
    {hatch(44,80,194,13)}{hatch(44,141,194,13)}
    {path('M44 93V141 M238 93V141',3,inside)}
    {label(141,122,'2 W/K')}
    {label(44,66,'80 °C',inside)}
    {arrow(238,25,238,76)}
    {label(250,47,'5 W',red,'start')}
    {circle(238,117,4.5,inside,inside)}
    {path('M243 117H266L275 108L282 126L289 108L296 126L303 108L310 126L317 108L326 117H386',1.65)}
    {rect(381,112,10,10,paper,inside)}
    {label(304,93,'0.5 W/K')}
    {label(304,151,'Film',gray)}
    {label(380,151,'20 °C',inside)}
    {path('M97 158L120 185H155',1,gray)}
    {label(162,190,'Insulated sides',gray,'start')}
  </>),
  'assignment':drawing("Heat path from node 1 to the room",
    "A 12 W input feeds node 1. In series lie a 4 W/K rod to node 2, a 2 W/K contact to node 3 and a 1 W/K end film to the environment at 22 °C.",167,<>
    {[54,164,274].map((x,i)=><g key={x}>
      {path(`M${x} 76h25l6 -10l8 20l8 -20l8 20l8 -20l8 20l8 -20l6 10h25`,1.7)}
      {circle(x,76,4,ink,ink)}
      {label(x,104,String(i+1),inside)}
      {label(x+55,38,['Rod','Contact','Film'][i])}
      {label(x+55,124,['4 W/K','2 W/K','1 W/K'][i])}
    </g>)}
    {arrow(9,76,49,76)}
    {label(35,55,'12 W',red)}
    {rect(379,71,10,10,paper,inside)}
    {label(386,104,'22 °C',inside)}
    {label(210,155,'Values are conductances',gray,'middle',14)}
  </>),
} satisfies Figures
