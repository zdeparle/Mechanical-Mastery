import {drawing,arrow,circle,label,path,rect,ink,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Sampling a dry exhaust stream",
    "Dry air with 20% excess and methane enter the reactor. A sample of the wet exhaust passes through a dryer before the oxygen measurement. The water leaves the sample on a separate branch.",189,<>
    {arrow(16,51,128,51,ink,true,1.6)}
    {arrow(16,115,128,115,ink,true,1.6)}
    {label(70,37,'Methane')}{label(70,102,'Dry air')}{label(70,140,'20% excess',inside)}
    {rect(128,26,65,110)}
    {path('M145 121C121 87 167 76 149 49Q180 72 171 91L181 79Q195 119 161 127Z',1.6,red,paper)}
    {arrow(193,80,264,80,ink,true,1.6)}{label(226,65,'Wet')}
    {rect(264,57,62,46)}{label(295,85,'Dryer')}
    {arrow(295,103,295,145,inside,true,1.6)}{label(295,168,'Water',inside)}
    {arrow(326,80,399,80,ink,true,1.6)}
    {label(363,62,'O₂ ?',inside)}{label(363,104,'Dry')}
  </>),
  'assignment':drawing("Two samples from the same exhaust line",
    "A heater takes 72 kg of methane per hour and delivers 860 kW of useful heat. Along one exhaust line the first dry oxygen sample reads 5.00% and the second downstream sample reads 6.0%. Neither sample is marked as correct.",222,<>
    {rect(34,81,98,87,wash)}
    {label(83,119,'Methane')}{label(83,141,'unit')}
    {arrow(82,25,82,81,ink,true,1.6)}
    {label(103,53,'72 kg/h',ink,'start')}
    {arrow(82,168,82,207)}
    {label(99,203,'860 kW useful heat',red,'start')}
    {path('M132 101H397 M132 133H397',1.7)}
    {arrow(158,117,381,117,motion,true,1.5)}
    {[225,341].map((x,i)=><g key={x}>
     {path(`M${x-4} 109v-46h8v46`,1.45,ink,paper)}
     {circle(x,52,12,paper,inside)}
     {label(x,57,String(i+1),inside)}
    </g>)}
    {label(284,24,'Dry O₂ samples',inside)}
    {label(188,87,'5.00%',inside,'middle',15)}{label(375,87,'6.0%',inside,'middle',15)}
    {label(268,160,'Exhaust',motion)}
  </>),
} satisfies Figures
