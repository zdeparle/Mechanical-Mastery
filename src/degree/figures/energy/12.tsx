import {drawing,arrow,hatch,label,path,rect,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("A cooling loop with partial tank use",
    "Water reaches the load at 6 °C and returns at 12 °C. The tank inventory diagram marks a 15% inactive fraction with hatching. The physical location of unused water is unspecified.",229,<>
    {rect(33,41,117,136,wash)}
    {hatch(33,41,117,20.4)}
    {label(91,117,'85%')}{label(91,139,'active')}
    {path('M150 77H297 M150 159H297',1.6)}
    {arrow(270,77,160,77,ink,true,1.7)}
    {arrow(189,159,293,159,inside,true,1.7)}
    {label(221,59,'12 °C')}
    {label(221,184,'6 °C',inside)}
    {rect(297,61,106,115,paper)}
    {label(350,108,'Load')}{label(350,134,'120 kWh')}
    {label(91,26,'Tank share',gray)}
    {label(210,217,'Hatching marks unused inventory',gray,'middle',14)}
  </>),
  'example-3':drawing("A one-hour peak beyond the chiller",
    "The tank starts with 150 kWh. Its exchanger has 0.90 discharge efficiency and can deliver at most 50 kW. The load still needing service is 80 kW for one hour.",186,<>
    {rect(24,45,117,87,wash)}
    {label(82,79,'At noon')}{label(82,103,'150 kWh',inside)}
    {arrow(141,88,179,88,ink,true,1.7)}
    {rect(179,60,71,56,paper)}
    {label(215,94,'0.90')}
    {arrow(250,88,401,88,inside,true,1.7)}
    {label(327,72,'50 kW limit',inside)}
    {label(328,115,'80 kW load')}
    {label(214,31,'Exchanger',gray)}
    {label(211,163,'Deficit after chiller · 1 h',gray)}
  </>),
  'assignment':drawing("Charging, holding and supplying the deficit",
    "A three-hour charge window offers up to 60 kW. Charging has efficiency 0.90. The initially empty tank can hold 130 kWh and retains 95% once. The two-hour delivery uses efficiency 0.80, a 50 kW limit and a 45 kW deficit.",245,<>
    {rect(140,53,141,133,wash,ink,4)}
    {label(210,85,'Starts empty')}{label(210,111,'130 kWh cap')}
    {path('M153 128H268',1,gray,'none','4 4')}
    {label(210,154,'Retain 95%',inside)}
    {arrow(17,105,140,105,ink,true,1.7)}
    {arrow(281,105,403,105,ink,true,1.7)}
    {label(76,46,'Night')}
    {label(76,70,'3 h',gray)}
    {label(76,92,'≤ 60 kW')}
    {label(75,132,'η = 0.90',inside)}
    {label(346,46,'Afternoon')}
    {label(346,70,'2 h',gray)}
    {label(346,92,'≤ 50 kW')}
    {label(346,132,'η = 0.80',inside)}
    {label(210,218,'Required at the load · 45 kW',gray)}
  </>),
} satisfies Figures
