import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,wash,type Drawing} from '../../Ink'

export default {
  5:drawing("Turbine shaft and electrical output",
    "On one 26 kg/s flow basis the turbine produces 485 kJ/kg and compression absorbs 310 kJ/kg. A mechanical loss of 150 kW precedes the 0.95 generator. An auxiliary branch draws 180 kW on the electrical side.",206,<>
    {rect(21,82,82,42,wash,ink,3)}{label(62,108,'Turbine')}
    {path('M103 103H207',1.7,inside)}{arrow(206,103,243,103,inside)}
    {circle(144,103,3,inside,inside)}{arrow(144,103,144,53,red)}
    {circle(196,103,3,inside,inside)}{arrow(196,103,196,158,red)}
    {label(145,24,'Compressor')}{label(145,46,'310 kJ/kg',red)}
    {label(62,150,'485 kJ/kg',inside)}
    {label(196,177,'150 kW',red)}{label(196,197,'Loss',gray,'middle',14)}
    {circle(275,103,31,wash)}{label(275,109,'Gen')}
    {label(275,58,'η = 0.95')}
    {arrow(306,103,404,103,ink,false,1.7)}{circle(354,103,3,ink)}
    {arrow(354,103,354,158)}{label(354,177,'180 kW',red)}
    {label(354,197,'Auxiliary',gray,'middle',14)}
  </>),
  6:drawing("Reheat loop and common mass path",
    "The first turbine takes steam from 3420 to 2850 kJ/kg. Reheat returns it to 3500 before the second expansion to 2420. The condenser outlet is 160 kJ/kg. The pump work is 20 kJ/kg. Same mass throughout.",224,<>
    {path('M89 44L142 24V102L89 82Z M274 44L327 24V102L274 82Z',1.6,ink,wash)}
    {label(114,69,'1')}{label(302,69,'2')}
    {rect(174,42,69,42)}{label(208,68,'Reheat',ink,'middle',15)}
    {arrow(142,63,173,63,ink,false,1.4)}{arrow(244,63,273,63,ink,false,1.4)}
    {rect(29,102,59,42)}{label(58,128,'Heat')}
    {path('M58 101V63',1.5)}{arrow(58,63,88,63,ink,false,1.4)}
    {path('M327 63H373V169',1.5)}{arrow(373,169,340,169,ink,false,1.4)}
    {rect(231,149,108,40)}{label(285,175,'Condenser')}
    {circle(130,169,23,wash)}{label(130,175,'P')}
    {arrow(231,169,154,169,ink,false,1.4)}{path('M107 169H58',1.5)}
    {arrow(58,169,58,145,ink,false,1.4)}
    {label(57,45,'3420',inside)}{label(174,31,'2850',inside)}{label(242,31,'3500',inside)}
    {label(373,45,'2420',inside)}{label(192,153,'160',inside)}
    {label(122,214,'Pump work 20',red)}{label(301,214,'h, w in kJ/kg',gray,'middle',14)}
  </>),
  10:drawing("Recuperator terminal pairs",
    "Exhaust enters at 760 K on the left and flows to the right at a capacity rate of 3 kW/K. Air enters on the right at 600 K and flows to the left at 2 kW/K. The minimum approach of 20 K applies at both ends.",168,<>
    {rect(100,25,220,110)}
    {path('M100 80H320',1.6)}
    {arrow(38,61,382,61,red)}{arrow(382,119,38,119,inside)}
    {label(210,47,'Exhaust  3 kW/K',red)}
    {label(210,105,'Air  2 kW/K',inside)}
    {label(55,43,'760 K',red)}{label(369,43,'Out ?',red)}
    {label(55,101,'Out ?',inside)}{label(369,101,'600 K',inside)}
    {label(210,159,'At each end ΔT ≥ 20 K',gray,'middle',15)}
  </>),
  12:drawing("Two fuel entries and recovered exhaust",
    "The gas turbine takes 120 MW of fuel. Its exhaust supplies 48 MW to a recovery stage with 10 MW of supplemental fuel. Separate gross outputs of 41 and 21 MW feed a common bus with a 3.5 MW electrical draw.",209,<>
    {rect(28,63,113,43,wash,ink,3)}
    {label(84,90,'Gas turbine',ink,'middle',15)}
    {rect(263,63,125,43,wash,ink,3)}
    {label(325,90,'Recovery',ink)}
    {arrow(84,28,84,61)}{label(84,21,'120 MW fuel',red)}
    {arrow(325,28,325,61)}{label(325,21,'10 MW fuel',red)}
    {arrow(142,84,261,84,inside)}{label(202,73,'48 MW',inside)}
    {arrow(84,108,84,162,ink)}{arrow(325,108,325,162,ink)}
    {label(95,137,'41 MW',ink,'start')}{label(314,137,'21 MW',ink,'end')}
    {path('M43 164H369',3)}
    {arrow(205,164,205,199)}{label(216,192,'3.5 MW loads',red,'start')}
  </>),
} satisfies Record<number,Drawing>
