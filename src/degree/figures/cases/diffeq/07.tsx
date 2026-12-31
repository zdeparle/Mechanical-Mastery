import {drawing,arrow,label,path,rect,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing("Stamp and surrounding air",
    "The heater supplies 24 W during each print and is off during rest. The uniform stamp stays thermally connected to 21 °C air in both intervals. The print lasts 24 s and the rest 36 s.",197,<>
    {label(20,28,'Print 24 s',red,'start')}
    {label(400,28,'Rest 36 s',gray,'end')}
    {path('M136 23 H269',1,gray,'none','3 5')}
    {rect(15,66,75,54,paper,red,3)}
    {label(52,99,'24 W',red)}
    {arrow(95,93,135,93,red)}
    {rect(139,52,114,82,wash,ink,3)}
    {label(196,85,'Stamp')}
    {label(196,111,'60 J/K')}
    {path('M253 93 H339',1.8,inside)}
    {label(296,80,'1.5 W/K',inside)}
    {path('M340 54 V135 M347 62 V127 M354 73 V116',1.4,gray)}
    {label(384,91,'Air')}
    {label(384,116,'21 °C')}
    {label(52,151,'Print only',red)}
    {label(299,169,'Connected throughout',inside)}
  </>),
  transfer:drawing("Switched air supplies",
    "The same stamp is exposed to 21 °C air while heating and 23 °C cabinet air during the rest. These are successive states. The air path changes conductance at the switch.",242,<>
    {label(15,24,'Print · 24 s',red,'start')}
    {label(15,146,'Rest setting · 36 s',gray,'start')}
    {path('M15 119 H405',1,gray,'none','3 5')}
    {rect(114,42,101,54,wash,ink,3)}
    {label(164,74,'Stamp')}
    {arrow(62,69,110,69,red)}
    {label(54,74,'24 W',red,'end')}
    {path('M215 69 H331',1.8,inside)}
    {label(273,56,'1.5 W/K',inside)}
    {path('M332 40 V98',2,gray)}
    {label(371,62,'Air')}
    {label(371,86,'21 °C')}
    {rect(114,160,101,54,wash,ink,3)}
    {label(164,192,'Stamp')}
    {label(53,181,'Heater',gray)}
    {label(53,205,'off',gray)}
    {path('M215 187 H331',1.8,inside)}
    {label(273,174,'3.0 W/K',inside)}
    {path('M332 158 V216',2,gray)}
    {label(373,180,'Cabinet',ink,'middle',15)}
    {label(373,205,'23 °C')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
