import {drawing,arrow,circle,label,path,rect,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  4:drawing("Absolute swirl at two rotor stations",
    "Separate end views share the same positive counterclockwise shaft sense. At the rightmost radius the inlet swirl of +95 m/s points up at 0.16 m. The outlet swirl of −15 m/s points down at 0.10 m. Velocity arrows are schematic.",221,<>
    {[90,294].map((x,i)=><g key={x}>
      {circle(x,108,i?35:56,wash,gray,1)}
      {circle(x,108,10)}{circle(x,108,2,ink)}
      {path(`M${x+10} 108h${i?25:46}`,1.6)}
      {circle(x+(i?35:56),108,4,inside,inside)}
      {path(`M${x+5} 87a21 21 0 0 0 -26 21`,1.7,motion,'none','5 4')}
      {arrow(x-20,101,x-21,108,motion,true)}
      {label(x,31,i?'Exit':'Inlet')}
      {label(x,189,i?'R0.10 m':'R0.16 m')}
    </g>)}
    {arrow(146,102,146,51,inside,false)}{arrow(329,114,329,149,inside,false)}
    {label(157,72,'+95 m/s',inside,'start',15)}
    {label(335,130,'−15 m/s',inside,'start',15)}
    {label(210,208,'Swirl arrows schematic',gray,'middle',14)}
  </>),
  5:drawing("Gas turbine state locations",
    "Flow enters the compressor at 310 K, is heated between machines and enters the turbine at 1250 K. The ideal outlet temperatures are 550 and 790 K, respectively. The shaft connects the two machines.",211,<>
    {path('M74 68L134 92V132L74 156Z',1.7,ink,wash)}
    {path('M264 92L324 68V156L264 132Z',1.7,ink,wash)}
    {path('M104 80V45',1.5)}
    {arrow(104,45,164,45,ink,false,1.5)}
    {rect(165,26,82,38)}{label(206,50,'Heat')}
    {path('M247 45H294',1.6)}{arrow(294,45,294,78,ink,false,1.6)}
    {arrow(10,112,71,112,ink,false,1.5)}{arrow(326,112,400,112,ink,false,1.5)}
    {label(41,97,'310 K')}{label(359,47,'1250 K')}
    {path('M134 112H264',2,inside,'none','7 3')}
    {label(199,103,'Shaft',inside)}
    {label(107,117,'C')}{label(294,117,'T')}
    {label(107,172,'Ideal outlet',gray,'middle',14)}{label(304,172,'Ideal outlet',gray,'middle',14)}
    {label(107,195,'550 K')}{label(304,195,'790 K')}
  </>),
  7:drawing("Two sections in counterflow",
    "The gas enters at 480 °C, crosses the hot section and then the economizer. Lower gas temperature limits of 235 °C and 175 °C apply after those two sections. Water and steam move oppositely, taking up 700 and 1900 kJ/kg in that order.",190,<>
    {rect(78,57,134,83)}{rect(244,57,112,83)}
    {arrow(22,79,388,79,red,false,1.8)}
    {arrow(393,118,33,118,inside,false,1.8)}
    {path('M212 79H225V41 M356 79H370V41',1,gray)}
    {label(49,43,'480 °C',red)}
    {label(218,31,'≥235 °C',red)}{label(365,31,'≥175 °C',red)}
    {label(145,103,'Hot section',ink,'middle',15)}
    {label(300,103,'Economizer',ink,'middle',15)}
    {label(144,165,'1900 kJ/kg',inside)}
    {label(300,165,'700 kJ/kg',inside)}
  </>),
  12:drawing("Steam extraction into an open heater",
    "Pumped condensate enters from the left at 260 kJ/kg. Its meter alone reads 6.50 kg/s. Steam enters from above at 2810 kJ/kg. A mixed outlet leaves at 860 kJ/kg.",188,<>
    {rect(167,81,108,81,wash,ink,20)}
    {label(221,127,'Heater')}
    {arrow(221,17,221,80,ink,false,1.8)}
    {label(207,35,'Bleed',ink,'end')}
    {label(235,56,'2810 kJ/kg',inside,'start')}
    {path('M19 121H87',1.8)}
    {circle(104,121,17)}{label(104,127,'M',inside)}
    {arrow(121,121,165,121,ink,false,1.8)}
    {label(81,72,'Condensate')}{label(81,98,'260 kJ/kg',inside)}
    {label(99,156,'6.50 kg/s',inside)}
    {arrow(277,121,401,121,ink,false,1.8)}
    {label(339,106,'Mixed')}{label(339,150,'860 kJ/kg',inside)}
  </>),
} satisfies Record<number,Drawing>
