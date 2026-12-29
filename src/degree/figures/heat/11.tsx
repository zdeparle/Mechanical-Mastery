import {drawing, ink, paper, wash, red, gray, green, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Two phase states in a condenser",
    "A saturated mixture enters the condenser from the left with quality 0.90. It leaves to the right with quality 0.20. The throughput is 0.050 kg/s and the heat removal path is downward.", 176, <>
    {rect(141,44,138,70,wash,ink,10)}
    {path('M150 62H268 M150 96H268',1.1,gray)}
    {label(210,85,'Condenser')}
    {arrow(21,79,141,79,green,true)}{arrow(279,79,399,79,green,true)}
    {label(78,63,'x = 0.90')}{label(342,63,'x = 0.20')}
    {label(211,30,'0.050 kg/s')}
    {arrow(210,114,210,156,red)}
    {label(225,151,'Heat removed',red,'start')}
  </>),
  'assignment': drawing("A condenser with an uncertain exit state",
    "The vapor stream enters at saturation at 0.080 kg/s. Saturated liquid at exit is a hypothesis. A separate 0.45 kg/s cooling-water stream warms from 18.0 °C to 25.5 °C. The layout represents balances and does not prescribe the exchanger arrangement.", 229, <>
    {rect(144,41,130,62,wash,ink,4)}
    {rect(144,132,130,55,paper,ink,4)}
    {label(209,67,'Vapor side')}{label(209,90,'0.080 kg/s')}
    {label(209,156,'Water side')}{label(209,178,'0.45 kg/s')}
    {arrow(25,72,144,72,green,true)}{arrow(274,72,401,72,green,true)}
    {arrow(25,159,144,159,green,true)}{arrow(274,159,401,159,green,true)}
    {arrow(209,103,209,132,red)}
    {label(83,38,'Saturated')}{label(83,60,'vapor')}{label(339,38,'Saturated')}{label(339,60,'liquid?',red)}
    {label(86,145,'18.0 °C')}{label(337,145,'25.5 °C')}
    {label(210,211,'Separate stream balances',gray)}
  </>),
} satisfies Figures
