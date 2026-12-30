import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  1:drawing("Filling an evacuated receiver",
    "Gas from a 340 K supply enters a rigid receiver. It loses 42 kJ of heat while its mixer receives 8.0 kJ. No other mass path is shown.", 196, <>
    {rect(117,41,193,117,wash,ink,28)}
    {arrow(25,78,146,78,green)}{label(65,60,'340 K',green)}
    {arrow(288,69,378,29,red,true)}{label(364,61,'42 kJ',red)}
    {path('M254 177V107 M228 97L280 117 M228 117L280 97',2)}
    {arrow(254,185,254,132,red)}{label(274,186,'8.0 kJ',red,'start')}
    {label(210,70,'Receiver')}{label(177,126,'2.00 kg')}{label(177,151,'at end',gray,'middle',15)}
  </>),
  3:drawing("Coupled reversible devices",
    "A 750 K source supplies 60 kW to the engine. Its shaft runs a refrigerator drawing heat from 250 K. The two separate rejection paths both enter the same 300 K reservoir.", 244, <>
    {rect(26,14,143,35,wash)}{rect(253,14,143,35,wash)}{rect(26,192,370,35,wash)}
    {label(97,37,'750 K')}{label(324,37,'250 K')}{label(210,216,'Common 300 K')}
    {circle(97,120,39,paper,ink,1.8)}{circle(324,120,39,paper,ink,1.8)}
    {label(97,126,'Engine')}{label(324,126,'Refrig.')}
    {arrow(97,49,97,80,red)}{arrow(324,49,324,80,green)}
    {arrow(97,159,97,191,red)}{arrow(324,159,324,191,red)}
    {arrow(137,120,284,120,ink,true)}{label(210,109,'Shaft')}{label(111,71,'60 kW',red,'start')}
  </>),
  8:drawing("Temperature stations in the Brayton loop",
    "The compressor inlet is held at 300 K. Its outlet may reach at most 540 K. The turbine inlet is held at 1200 K. The schematic gives the four machine ports without marking an operating ratio.", 221, <>
    {path('M48 124V68H145V106Z M272 106V68H371V124Z',1.6,ink,wash)}
    {path('M48 96H26V181H393V96H371M145 86H182M238 86H272',1.6)}
    {rect(182,68,56,36,paper)}{label(210,92,'Heat',red)}
    {arrow(26,142,26,96,green)}{arrow(149,86,181,86,green)}{arrow(240,86,271,86,green)}{arrow(365,181,303,181,green)}
    {label(104,144,'Compressor')}{label(320,144,'Turbine')}
    {label(55,202,'300 K')}{label(212,202,'Heat rejection',gray)}{label(125,32,'540 K limit',red)}{label(291,32,'1200 K')}
    {path('M159 40V76M256 40V76 M55 187L28 168',1,gray)}
  </>),
  10:drawing("Extraction between expansions",
    "A 5.0 kg/s flow enters the first stage at 3350 kJ/kg. At 2900 kJ/kg, 20% of inlet mass leaves for heating. The continuing stream reaches 2350 kJ/kg. Pump shaft input is separate.", 204, <>
    {path('M80 65V109L157 126V48Z M250 65V109L327 126V48Z',1.6,ink,wash)}
    {arrow(15,87,80,87,green)}{arrow(157,87,250,87,green)}{arrow(327,87,404,87,green)}
    {circle(202,87,3,green,green)}{arrow(202,87,202,151,green)}
    {label(117,93,'I')}{label(288,93,'II')}
    {label(53,32,'3350')}{label(202,32,'2900')}{label(365,32,'2350')}
    {label(45,132,'5.0 kg/s')}{label(201,174,'20% to heat',green)}
    {label(344,147,'Pump input',red)}{label(344,174,'55 kW',red)}
    {label(97,195,'h in kJ/kg',gray)}
  </>),
  11:drawing("Clockwise pressure path",
    "A clockwise rectangle has pressure endpoints 120 and 420 kPa and volume endpoints 0.020 and 0.050 m³. Pressure rises on the low-volume side.", 243, <>
    {path('M62 14V190H396',1.3)}
    {path('M62 43H182V190 M62 148H362V190',1,gray,'none','4 4')}
    {rect(182,43,180,105,paper,green)}
    {arrow(182,132,182,78,green)}{arrow(217,43,307,43,green)}
    {arrow(362,67,362,118,green)}{arrow(324,148,234,148,green)}
    {label(35,49,'420')}{label(35,154,'120')}{label(80,25,'p (kPa)',ink,'start')}
    {label(182,211,'0.020')}{label(362,211,'0.050')}{label(271,232,'V (m³)')}
  </>),
  13:drawing("Pump with a higher outlet",
    "A liquid enters at 4 m/s and leaves at 12 m/s from a cut 20 m higher. The shaft supplies 4.50 kW while 0.30 kW leaves as heat. The piping is schematic.", 216, <>
    {path('M58 159H150V109H172 M248 109H300V48H379',3)}
    {circle(210,109,38,wash,ink,1.8)}{path('M187 83L243 109L187 135Z',1.7)}
    {arrow(25,159,105,159,green)}{arrow(318,48,398,48,green)}
    {label(76,143,'4 m/s',green)}{label(353,32,'12 m/s',green)}
    {path('M116 159H358V48',1,gray,'none','4 3')}{label(358,109,'20 m')}
    {arrow(210,21,210,75,red)}{label(189,42,'Shaft 4.50 kW',red,'end')}
    {arrow(222,135,261,193,red,true)}{label(273,198,'0.30 kW',red,'start')}{label(66,199,'NTS',gray)}
  </>),
  15:drawing("Motor and compressor cases",
    "A motor draws 110 kW. Its shaft delivers 90% of that input to a separate compressor. Gas enters the compressor at 295 K and leaves at 470 K. Motor losses go to a separate path.", 198, <>
    {rect(80,75,90,68,wash,ink,4)}{path('M272 54H369L351 156H290Z',1.8,ink,wash)}
    {label(125,115,'Motor')}{label(321,111,'Gas')}
    {arrow(15,109,80,109,red)}{label(45,92,'110 kW',red)}
    {arrow(170,109,278,109,ink,true)}{label(224,93,'90%')}
    {arrow(125,144,125,183,red,true)}{label(141,184,'Motor losses',red,'start')}
    {arrow(320,19,320,54,green)}{arrow(320,156,320,189,green)}
    {label(339,34,'295 K',green,'start')}{label(339,186,'470 K',green,'start')}
  </>),
} satisfies Record<number,Drawing>
