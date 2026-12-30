import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Vapor-compression circuit",
    "Refrigerant leaves the evaporator at 410 kJ/kg and enters the compressor. Ideal discharge enthalpy is 440 kJ/kg. Liquid at 260 kJ/kg leaves the condenser for the valve. Motor and compressor efficiencies are 0.90 and 0.75 respectively.",221,<>
    {path('M225 129L270 146V172L225 189Z',1.6,ink,wash)}
    {label(247,164,'C')}
    {rect(49,139,107,40)}{label(102,164,'Evaporator',ink,'middle',15)}
    {arrow(157,159,223,159,ink,false,1.5)}
    {label(191,146,'410',inside)}
    {path('M270 159H362V43',1.5)}
    {arrow(362,43,273,43,ink,false,1.5)}
    {rect(167,23,105,40)}{label(219,48,'Condenser',ink,'middle',15)}
    {path('M167 43H101',1.5)}{arrow(101,43,101,76,ink,false,1.5)}
    {path('M86 77H116L86 105H116Z',1.5,ink,wash)}
    {arrow(101,106,101,138,ink,false,1.5)}
    {label(55,95,'Valve',ink)}
    {label(120,33,'260',inside)}
    {label(349,81,'Ideal 440',inside,'end')}
    {label(211,105,'h in kJ/kg',gray,'middle',14)}
    {label(207,213,'Motor 0.90 · Compressor 0.75',gray,'middle',15)}
  </>),
  3:drawing("Four intervals of heating demand",
    "The four constant demands are 40 kW over 9 h, 85 kW over 6 h, 120 kW over 5 h and 175 kW over 4 h. The primary heater limit is 100 kW. The graphic leaves backup dispatch unmarked.",227,<>
    {arrow(52,168,52,9,ink,true,1.35)}{arrow(52,168,402,168,ink,true,1.35)}
    {label(36,25,'kW')}
    {path('M52 92H390',1.5,inside,'none','6 3')}
    {label(43,97,'100',inside,'end',15)}
    {[[0,9,40],[9,6,85],[15,5,120],[20,4,175]].map(([t,h,p])=><g key={t}>
      {path(`M${52+t*14} 168v${-.76*p}h${14*h}v${.76*p}`,1.9,red)}
      {label(52+(t+h/2)*14,168-.76*p-(t===9?24:8),String(p),red)}
      {span(52+t*14,52+(t+h)*14,207,176,h+' h')}
    </g>)}
  </>),
  9:drawing("Temperature stations in a hydronic loop",
    "The source sends 3.2 kg/s of water out at 78 °C and receives it at 46 °C. The load sees 74 °C at entry and 49 °C at exit. The two pipe paths are shown separately.",176,<>
    {rect(18,32,75,122,wash,ink,5)}{rect(327,32,75,122,wash,ink,5)}
    {label(55,99,'Source')}{label(364,99,'Load')}
    {arrow(93,56,325,56,ink,false,1.7)}{arrow(327,131,95,131,ink,false,1.7)}
    {label(135,43,'78 °C',red)}{label(286,43,'74 °C',red)}
    {label(135,153,'46 °C',inside)}{label(288,153,'49 °C',inside)}
    {label(210,99,'3.2 kg/s')}
  </>),
  12:drawing("Heat loads over three blocks",
    "Each two-hour block has one useful load. Demands are 100, 300 and 160 kW in that order. The continuously operating module can supply 240 kW of heat. Boiler fuel and dispatch are unmarked.",195,<>
    {arrow(56,145,56,11,ink,true,1.35)}{arrow(56,145,396,145,ink,true,1.35)}
    {label(41,24,'kW',ink,'end')}
    {path('M56 51.4H393',1.8,inside,'none','6 4')}
    {label(45,56,'240',inside,'end')}
    {[100,300,160].map((p,i)=><g key={i}>
      {rect(77+i*106,145-.39*p,77,.39*p,'none',red)}
      {label(116+i*106,135-.39*p,String(p),red)}
      {label(116+i*106,170,'2 h')}
    </g>)}
  </>),
  14:drawing("Heating and defrost during one hour",
    "The heat pump provides 12 kW while drawing 4 kW for 50 minutes. During 10 minutes of defrost it removes 3 kW from the building and draws 3 kW electrically. The labels use building heat gain as positive.",175,<>
    {rect(89,21,260,39,wash,ink)}{rect(349,21,52,39,paper,inside)}
    {label(219,46,'Heating 50 min')}{label(375,45,'10 min',inside,'middle',13)}
    {path('M349 61V143',1,gray,'none','4 3')}
    {label(8,88,'Heat',ink,'start')}
    {label(8,124,'Power',ink,'start')}
    {label(218,88,'+12 kW',red)}{label(384,88,'−3 kW',red)}
    {label(218,124,'4 kW')}{label(384,124,'3 kW')}
    {label(210,161,'Last interval is defrost',gray,'middle',15)}
  </>),
  15:drawing("Steam extraction and the two pumps",
    "The main steam first passes through a 430 kJ/kg turbine stage. A 25 percent extraction leads to the heater. Remaining flow passes a 720 kJ/kg stage and condenser, then a 4 kJ/kg pump. The feed pump after mixing takes 12 kJ/kg. Values refer to mass through each device.",244,<>
    {path('M85 48L136 31V95L85 78Z M253 48L304 31V95L253 78Z',1.7,ink,wash)}
    {label(112,69,'1')}{label(280,69,'2')}
    {arrow(20,63,84,63,ink,false,1.6)}
    {arrow(136,63,251,63,ink,false,1.6)}
    {label(111,22,'430')}{label(279,22,'720')}
    {path('M304 63H374V128',1.6)}
    {rect(311,128,100,40)}{label(361,153,'Condenser',ink,'middle',14)}
    {path('M361 168V191',1.6)}{arrow(361,191,307,191,ink,false,1.6)}
    {circle(286,191,20,wash)}{label(286,196,'4',inside)}
    {arrow(266,191,236,191,ink,false,1.5)}
    {rect(146,169,89,44,wash,ink,10)}{label(190,197,'Heater')}
    {circle(190,63,3.3,ink)}{arrow(190,63,190,167,inside)}
    {label(205,123,'25%',inside,'start')}
    {arrow(146,191,98,191,ink,false,1.6)}
    {circle(77,191,20,wash)}{label(77,197,'12',inside)}
    {arrow(57,191,14,191,ink,false,1.6)}
    {label(177,237,'Stage and pump work in kJ/kg',gray,'middle',14)}
  </>),
  17:drawing("Combined power paths",
    "Fuel enters the gas turbine at 150 MW and gross electric output is 51 MW. An unknown part of the exhaust heat reaches a steam cycle with 28 percent gross conversion efficiency. The bus supplies 4 MW of auxiliaries and exports 66.80 MW.",206,<>
    {rect(28,74,105,50,wash,ink,3)}
    {label(80,104,'Gas turbine',ink,'middle',15)}
    {arrow(82,26,82,72)}{label(96,36,'150 MW',red,'start')}
    {arrow(134,99,274,99,inside)}{label(207,87,'Heat ?',inside)}
    {rect(275,74,116,50,wash,ink,3)}
    {label(333,93,'Steam')}{label(333,115,'28.0%')}
    {[82,333].map(x=><g key={x}>{arrow(x,125,x,158,ink,false,1.5)}</g>)}
    {label(95,147,'51 MW',ink,'start',15)}
    {path('M26 159H392',2.6)}
    {arrow(63,159,63,198,red)}{arrow(266,159,266,198,ink)}
    {label(74,188,'4.00 MW',red,'start')}{label(277,188,'66.80 MW',ink,'start')}
  </>),
  19:drawing("Air handler with drain collection",
    "The inlet mixture has 100 kPa total pressure and water vapor at 2.0 kPa. The outlet humidity ratio is 0.008. Dry air passes through at 1.8 kg/s. The liquid drain is separate.",175,<>
    {rect(160,34,110,88,wash,ink,5)}
    {path('M176 51H253L176 78L253 105H176',2,inside)}
    {arrow(15,77,158,77,ink,false,1.6)}
    {arrow(271,77,403,77,ink,false,1.6)}
    {label(86,42,'100 kPa')}{label(86,64,'Vapor 2.0 kPa',inside,'middle',15)}
    {label(335,56,'w = 0.008',inside)}
    {label(86,101,'Dry air',gray,'middle',15)}{label(86,127,'1.8 kg/s')}
    {arrow(215,123,215,165,ink,false,1.6)}{label(227,151,'Water',ink,'start')}
  </>),
} satisfies Record<number,Drawing>
