import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Where steam leaves to be reheated",
    "The expansion begins at 3390 kJ/kg. The first turbine leaves steam at 2910, the reheater adds energy to reach 3510, and the second turbine exits at 2610. A separate single expansion from the same inlet ends at 2350 kJ/kg.",249,<>
    {path('M91 59L155 38V119L91 98Z M267 59L331 38V119L267 98Z',1.7,ink,wash)}
    {arrow(10,78,91,78,ink,true,1.6)}
    {label(48,64,'3390')}
    {label(123,84,'HP')}{label(299,84,'LP')}
    {rect(172,57,78,43,paper,red)}
    {arrow(211,17,211,57,red)}{label(211,84,'Reheat',red)}
    {arrow(155,78,172,78,ink,true,1.3)}
    {arrow(250,78,267,78,ink,true,1.3)}
    {arrow(331,78,410,78,ink,true,1.6)}
    {label(371,64,'2610')}
    {label(158,145,'2910')}{label(266,145,'3510')}
    {path('M164 85V126 M258 85V126',1,gray)}
    {path('M23 161H396',1,gray,'none','5 4')}
    {label(49,194,'3390')}{arrow(81,189,126,189,ink,true,1.5)}
    {rect(126,172,168,34)}{label(210,194,'One expansion',ink,'middle',15)}
    {arrow(294,189,339,189,ink,true,1.5)}{label(370,194,'2350')}
    {label(210,232,'Steam enthalpy, kJ/kg',gray,'middle',15)}
  </>),
  'problem-2':drawing("A bleed between turbine stages",
    "Steam at 3300 kJ/kg enters the first stage. At 2800 kJ/kg, 20% of the entering flow leaves through a side port. The unmarked remaining flow expands through the second stage to 2300 kJ/kg.",226,<>
    {path('M95 59L165 37V117L95 95Z M254 59L324 37V117L254 95Z',1.7,ink,wash)}
    {label(130,82,'I')}{label(289,82,'II')}
    {arrow(14,77,95,77,ink,true,1.6)}
    {arrow(165,77,254,77,ink,true,1.6)}
    {arrow(324,77,405,77,ink,true,1.6)}
    {label(53,61,'3300')}{label(209,61,'2800')}{label(365,61,'2300')}
    {circle(209,77,3,ink,ink)}
    {arrow(209,77,209,161,inside,true,1.7)}
    {label(224,146,'20% leaves',inside,'start')}
    {label(210,201,'Steam enthalpy, kJ/kg',gray)}
  </>),
  'assignment':drawing("Bleed steam and the two feed pumps",
    "Main steam at 3315 kJ/kg feeds turbine I. Extraction at 2785 branches to the open heater. Turbine II supplies a condenser from 2285 to 180. Pump 1 sends condensate at 185 to the heater. Its mixed outlet at 705 feeds pump 2 and then the boiler at 715.",298,<>
    {rect(19,84,63,106)}
    <g transform="translate(56 137) rotate(-90)">{label(0,0,'Boiler')}</g>
    {path('M50 84V55H123 M184 55H248 M309 55H362V108 M362 169V232H304 M264 232H242 M169 232H148 M108 232H50V190',1.65)}
    {arrow(61,55,119,55,ink,true,1.55)}
    {[123,248].map((x,i)=><g key={x}>
     {path(`M${x} 37l61 -17v70l-61 -17Z`,1.5,ink,wash)}
     {label(x+31,60,i?'II':'I')}
    </g>)}
    {label(85,40,'3315')}{label(217,40,'2785')}{label(356,40,'2285')}
    {arrow(362,69,362,107,ink,true,1.55)}
    {rect(327,108,70,61)}
    {label(362,144,'Cond.',ink,'middle',15)}
    {circle(209,55,3,ink,ink)}
    {arrow(209,55,209,204,inside,true,1.8)}
    {label(192,126,'Bleed',inside,'end')}
    {rect(169,204,73,56)}{label(206,226,'Open')}{label(206,246,'heater',ink,'middle',15)}
    {[128,284].map((x,i)=><g key={x}>
     {circle(x,232,20)}
     {path(`M${x-20} 232l32 -16v32Z`,1.4)}
     {label(x,277,i?'P1':'P2',gray,'middle',15)}
    </g>)}
    {arrow(344,232,305,232,ink,true,1.5)}{arrow(93,232,51,232,ink,true,1.5)}
    {label(334,218,'180')}{label(265,194,'185')}
    {label(146,194,'705')}{label(76,218,'715')}
    {path('M143 201L158 220V229 M268 201L253 220V229',1,gray)}
    {label(211,289,'kJ/kg',gray,'middle',15)}
  </>),
} satisfies Figures
