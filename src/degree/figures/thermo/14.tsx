import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Transfers at the plant boundary",
    "The plant receives 8 MW. Its generator produces 3.1 MW, including 0.30 MW for auxiliaries. Inside the boundary the regenerator transfers 1.5 MW. A process receives 3.2 MW. A separate heat rejection path is shown.", 283, <>
    {path('M68 45H346V222H68Z',1.3,gray,'none','7 4')}
    {rect(92,68,120,49,wash,ink,3)}
    {label(152,86,'Generator')}{label(152,108,'3.1 MW')}
    {arrow(212,92,392,92,inside,true)}
    {circle(272,92,3.4,inside,inside)}
    {arrow(272,92,272,140,inside,true)}
    {rect(221,140,101,55,wash,ink,3)}
    {label(272,162,'Aux.')}{label(272,183,'0.30 MW')}
    {label(302,72,'Export',inside)}
    {arrow(17,135,86,135,red)}{label(41,119,'8 MW',red)}
    {path('M102 142V195H193V142',1.6,red)}
    {arrow(193,168,193,140,red)}
    {label(149,170,'1.5 MW',red)}
    {label(149,211,'Regenerator')}
    {arrow(162,222,162,261,red)}
    {label(179,258,'Process 3.2 MW',red,'start')}
    {arrow(279,45,279,13,red)}{label(264,28,'Heat rejected',red,'end')}
  </>),
  'assignment': drawing("Three thermal contacts and an export",
    "The 1100 K reservoir supplies 10,000 kW to a cyclic plant. The 400 K process receives 4500 kW on the first shift. Net export is 3500 kW. Rejected heat reaches an environment at 300 K.", 249, <>
    {rect(143,11,126,33,wash,ink,4)}
    {label(206,33,'1100 K')}
    {rect(142,88,128,54,paper,ink,4)}
    {label(206,110,'Cyclic')}{label(206,132,'plant')}
    {arrow(206,44,206,88,red)}{label(222,72,'10,000 kW',red,'start')}
    {arrow(270,115,400,115,inside,true)}{label(336,102,'3500 kW',inside)}
    {path('M159 142V168H110 M253 142V168H310',2,red)}
    {arrow(110,168,110,199,red)}{arrow(310,168,310,199,red)}
    {rect(26,199,168,34,wash,ink,4)}{rect(226,199,168,34,wash,ink,4)}
    {label(110,221,'Process 400 K')}{label(310,221,'Ambient 300 K')}
    {label(88,156,'4500 kW',red)}{label(76,133,'First shift')}
  </>),
} satisfies Figures
