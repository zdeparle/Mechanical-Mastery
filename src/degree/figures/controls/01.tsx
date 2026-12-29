import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,type Figures} from '../Ink'
function sumAt(x:number,y:number,negative=false){
  return <>
    {circle(x,y,12)}
    {negative?<>{label(x-18,y-11,'+')}{label(x+14,y+28,'−')}</>:label(x,y+5,'+')}
  </>
}

export default {
  'example-2':drawing("A load inside a position loop",
    "The 8 mm reference enters the positive side of a comparator. True position returns with a minus sign. A gain of 6 N/mm precedes an additive plant-input force. The stage compliance is 0.5 mm/N.",189,<>
    {label(12,50,'8 mm',ink,'start')}
    {arrow(12,86,59,86,ink,true,1.5)}
    {sumAt(71,86,true)}
    {arrow(83,86,117,86,ink,true,1.5)}
    {label(98,74,'e',inside)}
    {rect(117,63,75,46)}{label(154,91,'6 N/mm',ink,'middle',15)}
    {arrow(192,86,222,86,ink,true,1.5)}
    {sumAt(234,86)}
    {arrow(234,36,234,73,red)}
    {label(234,24,'0 or −4 N',red)}
    {arrow(246,86,270,86,ink,true,1.5)}
    {rect(270,63,92,46)}{label(316,91,'0.5 mm/N',ink,'middle',15)}
    {arrow(362,86,408,86,ink,true,1.5)}
    {circle(381,86,2.7,ink,ink)}
    {label(388,74,'x',inside)}
    {path('M381 86V144H71V128')}{arrow(71,129,71,99,ink,true,1.5)}
    {label(220,172,'Measured position equals x',gray,'middle',15)}
  </>),
  'assignment':drawing("Where the bias and external force enter",
    "Controller gain K acts on command minus biased position. Optional feedforward adds before the 5 N limiter. The external load enters after the limiter, before the compliant stage. Only the feedback reading includes the sensor bias.",244,<>
    {label(16,86,'r',inside)}
    {arrow(10,101,50,101,ink,true,1.5)}
    {sumAt(62,101,true)}
    {arrow(74,101,101,101,ink,true,1.5)}
    {rect(101,82,34,38)}{label(118,106,'K')}
    {arrow(135,101,154,101,ink,true,1.5)}
    {sumAt(166,101)}
    {arrow(166,40,166,88,ink,true,1.5)}{label(166,29,'0 or r/P')}
    {arrow(178,101,197,101,ink,true,1.5)}
    {rect(197,79,56,44)}{label(225,106,'±5 N')}
    {arrow(253,101,272,101,ink,true,1.5)}
    {sumAt(284,101)}
    {arrow(284,40,284,88)}{label(284,29,'−0.50 N',red)}
    {arrow(296,101,316,101,ink,true,1.5)}
    {rect(316,82,36,38)}{label(334,106,'P')}
    {arrow(352,101,407,101,ink,true,1.5)}
    {circle(377,101,2.6,ink,ink)}{label(391,87,'x',inside)}
    {path('M377 101V180H268')}{arrow(269,180,238,180,ink,true,1.5)}
    {sumAt(226,180)}
    {arrow(226,137,226,167)}
    {label(243,152,'+0.20 mm',red,'start')}
    {path('M214 180H62V148')}{arrow(62,149,62,114,ink,true,1.5)}
    {label(132,168,'Reading',inside)}
    {label(210,224,'r = 9 mm · P = 2 mm/N')}
  </>),
} satisfies Figures
