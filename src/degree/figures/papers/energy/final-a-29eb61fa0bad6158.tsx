import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Campus generator and useful services",
    "A generator receives 1000 kW of fuel. It delivers 320 kW of net electricity and can recover 430 kW as heat. Only 270 kW of heat is useful in this hour. The comparison must meet those same end uses.",177,<>
    {rect(31,69,112,46,wash,ink,4)}{label(87,97,'Generator')}
    {arrow(86,34,86,67)}{label(86,25,'1000 kW fuel',red)}
    {path('M143 91H190V45',1.7)}{arrow(190,45,293,45,ink,false,1.7)}
    {label(240,30,'320 kW')}{label(305,51,'Electric',ink,'start')}
    {path('M190 91V128',1.7,inside)}{arrow(190,128,292,128,inside)}
    {circle(190,91,3,ink)}
    {label(247,113,'270 kW',inside)}{label(305,133,'Heat used',inside,'start')}
    {path('M190 128V157H170',1.2,inside,'none','2 3')}{label(162,146,'430 kW',inside,'end')}{label(162,166,'recoverable',gray,'end',14)}
  </>),
  4:drawing("Air and liquid crossing the coil boundary",
    "Air flows through the coil left to right at 2.0 kg/s dry air. Enthalpy falls from 63 to 39 kJ/kg dry air and humidity ratio from 0.014 to 0.009. Condensate leaves separately at 50 kJ/kg. Heat is removed through the coil.",208,<>
    {rect(142,46,136,104)}
    {path('M167 67H251L167 95L251 123H167',2,inside)}
    {arrow(26,95,136,95,ink,false,1.65)}{arrow(280,95,395,95,ink,false,1.65)}
    {label(77,60,'h = 63')}{label(77,82,'w = 0.014')}
    {label(345,60,'h = 39')}{label(345,82,'w = 0.009')}
    {arrow(210,46,210,10,inside)}
    {label(221,28,'Cooling',inside,'start')}
    {arrow(210,151,210,191,ink,false,1.65)}
    {label(224,181,'Drain 50 kJ/kg',ink,'start',15)}
    {label(73,133,'2.0 kg/s')}{label(73,155,'dry air',gray)}
  </>),
  14:drawing("Valve inlet before and after subcooling",
    "The two cases have valve inlet enthalpies of 240 and 220 kJ/kg. Both use an isenthalpic throttle and the same 160 kW evaporator. Exit vapor at 400 kJ/kg feeds a compressor needing 45 kJ/kg.",187,<>
    {path('M81 80L119 110V80L81 110Z',1.6,ink,wash)}
    {arrow(15,95,79,95,ink,false,1.5)}{arrow(120,95,160,95,ink,false,1.5)}
    {rect(161,72,113,46)}{label(217,101,'Evaporator',ink,'middle',15)}
    {path('M340 60L392 80V110L340 130Z',1.6,ink,wash)}
    {label(365,101,'C')}
    {arrow(275,95,339,95,ink,false,1.5)}
    {label(78,26,'Before 240',inside)}{label(78,47,'After 220',inside)}
    {label(100,137,'Valve')}{label(307,82,'400',inside)}
    {arrow(217,33,217,71,red)}{label(217,23,'160 kW',red)}
    {label(333,157,'45 kJ/kg')}
    {label(129,169,'Enthalpies in kJ/kg',gray,'middle',14)}
  </>),
  16:drawing("Electrical feed to three consumers",
    "An 18 kW common electrical supply feeds a heat pump including its fan, an auxiliary heater and a 3 kW unrelated load. The heat pump delivers 24 kW at COP 2.4. Resistance heating has unit efficiency.",194,<>
    {path('M53 47H367',3)}
    {label(210,28,'Electrical limit 18 kW')}
    {[78,210,342].map((x,i)=><g key={x}>
      {arrow(x,49,x,82,ink,false,1.6)}
      {rect(x-57,83,114,55,wash,ink,4)}
      {label(x,105,['Heat pump','Resistance','Other'][i],ink,'middle',15)}
      {label(x,126,['COP 2.4','η = 1','3 kW'][i],gray,'middle',15)}
    </g>)}
    {arrow(78,139,78,184,red)}{arrow(210,139,210,184,red)}
    {label(90,171,'24 kW',red,'start')}{label(222,171,'Heat ?',red,'start')}
  </>),
  17:drawing("Boiling point and gas exit station",
    "Gas at 540 °C enters the hot section at a heat capacity rate of 15 kW/K. The terminal comparison is between its unknown exit temperature and the 235 °C boiling temperature. The steam rate is 2.5 kg/s.",178,<>
    {rect(106,31,193,112)}
    {path('M106 87H299',1.5)}
    {arrow(21,68,391,68,red)}
    {label(53,50,'540 °C',red)}
    {label(201,53,'Gas 15 kW/K',red)}
    {label(353,50,'Exit ?',red)}
    {label(202,112,'2.5 kg/s steam',inside,'middle',15)}
    {path('M117 126h169',1.8,inside)}
    {path('M307 87H377 M307 126H377 M370 87V126',1,gray)}
    {label(333,117,'235 °C',inside)}
    {label(210,167,'Required approach ≥20 K',gray,'middle',15)}
  </>),
  19:drawing("Thermal and hydraulic boundaries",
    "A source supplies a closed water loop. The terminal receives 760 kW. The piping loses 40 kW before the terminal. A 16 K source temperature difference and a pump rise of 180 kPa are specified.",207,<>
    {rect(28,60,81,113,wash,ink,6)}{rect(305,60,99,113,wash,ink,6)}
    {path('M109 87H189 M227 87H305 M305 152H109',1.7)}
    {circle(208,87,19)}
    {path('M199 76L219 87L199 98Z',1.3,ink,ink)}
    {arrow(267,87,302,87,ink,false,1.7)}
    {arrow(149,152,111,152,ink,false,1.7)}
    {label(68,99,'Source')}{label(68,130,'16 K',inside)}
    {label(354,99,'Terminal')}{label(354,130,'760 kW',inside)}
    {label(208,130,'180 kPa',ink,'middle',15)}
    {arrow(255,87,255,26,red)}{label(266,34,'40 kW loss',red,'start')}
    {label(211,185,'Return',gray,'middle',15)}
  </>),
} satisfies Record<number,Drawing>
