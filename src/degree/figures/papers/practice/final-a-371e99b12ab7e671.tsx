import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,wash,type Drawing} from '../../Ink'

export default {
  4:drawing("Process starts and accepted units",
    "The electrical process uses 14 kW·h per start. Material contributes 1.2 kg CO₂e for each start. Of those starts 80 percent pass to the separate finishing process, which uses 3 kW·h per accepted unit. The diagram assigns no recycling credit.",194,<>
    {rect(34,67,119,52,wash,ink,3)}
    {label(93,87,'Process')}{label(93,108,'14 kW·h',inside)}
    {rect(266,67,120,52,wash,ink,3)}
    {label(326,87,'Finish')}{label(326,108,'3 kW·h',inside)}
    {arrow(154,93,265,93,ink,false,1.5)}
    {label(211,58,'80%',ink)}
    {label(210,78,'accepted',ink,'middle',14)}
    {circle(196,93,3,ink)}
    {arrow(196,93,196,151,ink,false,1.6)}
    {label(196,175,'Rejected',gray)}
    {label(93,21,'Material',gray,'middle',14)}
    {label(93,42,'1.2 kg CO₂e')}
    {arrow(93,48,93,66,ink,false,1.25)}
    {label(93,141,'Per start',gray,'middle',14)}
    {label(326,141,'Per accepted',gray,'middle',14)}
  </>),
  6:drawing("Dependencies among five tasks",
    "A and B can both begin at day zero. C depends on A and B. D depends on B only. E depends on C and D. Durations in days appear within each task. No dates are assigned.",176,<>
    {[[31,23,'A  8'],[31,107,'B  3'],[179,23,'C  3'],[179,107,'D  6'],[321,65,'E  4']].map(([x,y,s])=><g key={s}>
      {rect(+x,+y,72,40,wash,ink,3)}{label(+x+36,+y+26,String(s))}
    </g>)}
    {arrow(104,43,177,43,ink,true,1.45)}
    {arrow(104,127,177,127,ink,true,1.45)}
    {arrow(104,115,177,55,ink,true,1.45)}
    {arrow(252,43,319,78,ink,true,1.45)}
    {arrow(252,127,319,92,ink,true,1.45)}
    {label(213,169,'Durations in days',gray,'middle',15)}
  </>),
  11:drawing("Two service dates and a sale",
    "At time zero the test stand costs 18 000 USD. Year-one service costs 2000 USD, year-two service 3300 USD. A separate sale credit of 11 000 USD coincides with the second service payment. Arrows are schematic.",189,<>
    {arrow(21,79,403,79,ink,true,1.35)}
    {arrow(62,79,62,149,red)}{arrow(201,79,201,110,red)}{arrow(340,79,340,119,red)}
    {arrow(340,79,340,21,inside)}
    {label(62,66,'Now')}{label(201,66,'Year 1')}{label(324,66,'Year 2',ink,'end')}
    {label(323,32,'Sale 11 000',inside,'end')}
    {label(62,173,'18 000',red)}{label(201,133,'2000',red)}{label(340,142,'3300',red)}
    {label(270,173,'USD · NTS',gray,'middle',14)}
  </>),
  18:drawing("Water paths for one filter cartridge",
    "Each cartridge accepts up to 340 L total throughput. Its initial 20 L flush goes to waste. The remaining operating phase supplies usable water until the job is finished or that cartridge reaches its limit. No cartridge count is indicated.",155,<>
    {arrow(19,80,124,80,ink,false,1.5)}
    {label(66,61,'Input')}
    {rect(125,51,102,58,wash,ink,10)}
    {label(176,75,'Cartridge',ink,'middle',15)}{label(176,96,'≤340 L',inside)}
    {path('M227 80H260M260 35V122',1.5)}{circle(260,80,3,ink)}
    {arrow(260,35,388,35,ink,true,1.6)}
    {arrow(260,122,388,122,ink,true,1.6)}
    {label(325,24,'First 20 L',ink,'middle',15)}
    {label(325,59,'Discard',red,'middle',15)}
    {label(325,108,'Then usable',inside,'middle',15)}
    {label(106,137,'One cartridge',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
