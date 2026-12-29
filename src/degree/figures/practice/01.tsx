import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("The order and the available machine time",
    "A 40-hour order is drawn against the first 15 hours of idle capacity. The remaining machine time displaces other work with USD 95 in sales and USD 40 in avoidable expense per hour. The two values are separate.",217,<>
    {span(38,382,44,68,'Order · 40 h')}
    {rect(38,70,344,42,paper)}{hatch(38,70,129,42)}
    {label(275,97,'Displaced work')}
    {span(38,167,152,118,'Idle 15 h')}
    {label(272,146,'Per displaced hour',gray,'middle',15)}
    {label(273,171,'USD 95 sales',ink)}
    {label(273,195,'USD 40 costs',ink)}
  </>),
  'example-3':drawing("Cost per start and credit per reject",
    "A batch of 120 blanks enters one process with a USD 360 setup fee and USD 9 per start. Inspection sends 108 accepted units to delivery and the rest to recovery at USD 3 each. No reject count is printed.",230,<>
    {rect(119,67,120,86,wash)}
    {arrow(16,110,119,110,ink,true,1.6)}
    {label(65,80,'120')}{label(65,100,'blanks',ink,'middle',15)}
    {label(179,98,'Setup 360')}{label(179,127,'9 per start',ink,'middle',15)}
    {path('M239 110H269V54 M269 110V164',1.55)}
    {circle(269,110,3,ink,ink)}
    {arrow(269,54,398,54,ink,true,1.7)}
    {arrow(269,164,398,164,inside,true,1.7)}
    {label(333,36,'108 accepted')}
    {label(333,148,'Rejects',inside)}
    {label(333,189,'3 each',inside)}
    {label(152,211,'Amounts in USD',gray,'middle',15)}
  </>),
} satisfies Figures
