import {circle,drawing,gray,hatch,ink,label,paper,path,rect,red,span,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Strip, source and two equal elements',
    'A strip extends from the 30 °C base at x = 0 to an insulated end at x = 0.400 m. Two equal elements share the central node. The strip generates 200 W per metre everywhere. The mark at 0.100 m is an observation location inside the first element.',217,<>
    {rect(49,70,316,42,wash)}
    {hatch(33,58,16,66)}{hatch(365,67,14,48,5)}
    {label(207,22,'200 W/m throughout',red)}
    {path('M54 52V45H360V52',1.35,red)}
    {path('M49 91H365',1.6)}
    {[49,207,365].map(x=><g key={x}>{circle(x,91,5,paper)}</g>)}
    {path('M128 99v38H109',1.15,red)}
    {path('M123 100L128 93L133 100Z',1.25,red,paper)}
    {label(102,142,'0.100 m',red,'end')}
    {label(38,42,'30 °C')}
    {path('M379 91H397V129H371',1,gray)}
    {label(366,135,'Insulated',ink,'end')}
    {span(49,365,188,151,'0.400 m')}
  </>),
  transfer:drawing('New thermal connection at the far end',
    'The base remains at 30 °C. The heated strip retains the two equal elements. A thermal connection of conductance 5 W/K now joins the last node to a second reservoir at 30 °C. It replaces the former insulation at that end.',180,<>
    {rect(38,77,218,38,wash)}
    {hatch(23,62,15,68)}
    {label(51,48,'30 °C')}
    {label(154,60,'200 W/m',red)}
    {path('M38 96H269l6-10 10 20 10-20 10 20 10-20 10 20 6-10H365',1.7)}
    {[38,147,256].map(x=><g key={x}>{circle(x,96,5,paper)}</g>)}
    {label(300,65,'G = 5 W/K')}
    {rect(365,62,26,68,wash)}
    {label(376,46,'30 °C')}
    {label(147,144,'Strip',gray)}
    {label(342,153,'Reservoir',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
