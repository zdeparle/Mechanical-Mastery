import {drawing,arrow,axis,circle,hatch,hub,label,path,rect,span,support,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Plotter bridge under one pen load",
    "A simply supported bridge spans 600 mm between a pin and a roller. The 12 N pen load acts transversely at midspan. The allowed movement relative to the board is 0.10 mm. No deflected shape is shown.",170,<>
    {rect(32,67,356,16)}
    {support(42,75)}{support(378,75,true)}
    {path('M210 44V115',1,gray,'none','5 4')}
    {arrow(210,15,210,64)}
    {label(225,35,'12 N',red,'start')}
    {label(210,111,'Midspan',gray,'middle',15)}
    {span(42,378,147,114,'600 mm')}
  </>),
  3:drawing("Lamp and controller power",
    "Each 3 ms lamp pulse is at 18 W. Between pulses the lamp takes 1.0 W. The controller draws a continuous 5 W. The frequency is 80 pulses per second. Both traces use the same scale.",212,<>
    {arrow(60,160,60,8,ink,true,1.3)}{arrow(60,160,403,160,ink,true,1.3)}
    {path('M60 160V34H132V153H360V34H393',2.1,red)}
    {path('M60 125H390',1.9,inside,'none','5 4')}
    {label(48,39,'18',ink,'end')}{label(48,130,'5',ink,'end')}{label(48,158,'1',ink,'end')}
    {label(17,20,'W')}
    {label(96,24,'Lamp',red)}
    {label(256,115,'Controller',inside)}
    {span(60,132,191,167,'3 ms')}
    {label(249,60,'80 pulses/s',red)}
  </>),
  4:drawing("From fault flag to braking",
    "The carriage moves in +x at 120 mm/s when the flag appears. Its speed rises toward a 130 mm/s ceiling. Braking starts 48 ms after the flag. The lower drawing marks an unknown flag coordinate and the 39.5 mm boundary. Timing and positions are schematic.",229,<>
    {arrow(72,112,72,11,ink,true,1.35)}{arrow(72,112,400,112,ink,true,1.35)}
    {path('M72 32.615L129 26H187L360 112',2.25,inside)}
    {path('M187 27V118 M72 26H129',1,gray,'none','4 4')}
    {label(161,18,'130',ink)}{label(61,38,'120',ink,'end')}
    {label(64,82,'mm/s',gray,'end',14)}
    {label(71,137,'Flag')}{label(187,137,'48 ms')}
    {label(275,40,'Braking',inside)}
    {label(384,101,'t')}
    {arrow(39,183,401,183,ink,true,1.4)}
    {circle(104,183,4,motion,motion)}{path('M337 170V196',2,red)}
    {label(104,171,'x ?',motion)}{label(337,163,'39.5 mm',red)}
    {label(211,216,'Both scales schematic',gray,'middle',14)}
  </>),
  6:drawing("Cartridge, liner and free width",
    "The opening is 16.00 ± 0.08 mm. One liner takes 0.20 ± 0.03 mm alongside a 15.50 ± 0.10 mm cartridge. The remaining free width is collected at one side and shown enlarged.",191,<>
    {hatch(24,61,13,83)}{hatch(380,61,13,83)}
    {rect(37,68,26,67,paper,inside)}{rect(63,68,249,67,wash,ink,4)}
    {span(37,380,39,56,'16.00 ± 0.08')}
    {label(188,95,'Cartridge')}{label(188,119,'15.50 ± 0.10')}
    {span(312,380,108,132,'Free')}
    {path('M50 135V162H69',1,inside)}
    {label(77,168,'Liner 0.20 ± 0.03',inside,'start',15)}
    {label(387,170,'mm · NTS',gray,'end',14)}
  </>),
  10:drawing("Cartridge offset from the mount",
    "The cartridge mass is 0.50 kg. Its perpendicular distance from the support to the lateral force line is 20 mm. The two acceleration cases are +3 and −4 m/s² along the same lateral axis.",198,<>
    {hatch(121,26,178,13)}
    {rect(202.5,39,15,80)}
    {rect(169.5,119,81,52,wash,ink,5)}
    {label(210,151,'0.50 kg')}
    {path('M116 39H58V145H149 M55 47L58 39L61 47M55 137L58 145L61 137',1,gray)}
    <g transform="translate(43 95) rotate(-90)">{label(0,0,'20 mm')}</g>
    {axis(65,145,163,145)}{axis(258,145,380,145)}
    {arrow(258,145,330,145,motion,true)}{label(305,171,'+3 m/s²',motion)}
    {arrow(161,145,65,145,motion,true)}{label(110,171,'−4 m/s²',motion)}
    {label(294,97,'Two cases',gray,'middle',14)}
    {label(349,36,'Mount',gray)}
  </>),
  11:drawing("Board, pen and stage coordinates",
    "Positive x points right. The board moves +0.10 mm from nominal. The pen coordinate lies 0.06 mm ahead of its stage reading along +x. During the 2 ms delay, motion is toward negative x. The three rows use separate references.",191,<>
    {arrow(81,26,392,26,ink,true,1.4)}
    {label(58,32,'+x')}
    {path('M144 46V137',1.1,gray,'none','3 5')}
    {label(116,68,'Board shift',ink,'end',15)}
    {arrow(144,62,254,62,inside,true)}
    {label(267,68,'+0.10 mm',inside,'start')}
    {label(116,109,'Pen offset',ink,'end',15)}
    {arrow(144,103,210,103,inside,true)}
    {label(222,109,'+0.06 mm',inside,'start')}
    {label(116,150,'Delay',ink,'end',15)}
    {arrow(254,144,144,144,motion,true)}
    {label(267,150,'−70 mm/s',motion,'start')}
    {label(209,181,'Separate origins · delay 2 ms',gray,'middle',14)}
  </>),
  13:drawing("Travel allocated to one continuous mark",
    "A 500 mm uniform-speed marking region lies inside the 528 mm total travel. The two equal end regions allow acceleration from rest and deceleration back to rest. The end regions are drawn enlarged.",157,<>
    {span(34,386,31,52,'528 mm')}
    {rect(34,56,352,41)}{rect(95,56,230,41,paper,inside)}
    {label(210,82,'500 mm mark',inside)}
    {label(65,82,'In')}{label(355,82,'Out')}
    {path('M59 113l8 9 M63 113l8 9 M349 113l8 9 M353 113l8 9',1.6)}
    {path('M34 103V118H95V103 M325 103V118H386V103',1,gray)}
    {label(210,143,'Equal end regions enlarged',gray,'middle',14)}
  </>),
  14:drawing("Pen carriage and direct-drive pulley",
    "A 1.8 kg pen carriage accelerates forward at 2.5 m/s² against a constant 3 N resistance. The no-slip pulley has pitch radius 12 mm. The 0.00024 kg·m² rotating inertia is on the motor side.",199,<>
    {hub(328,111,46)}
    {path('M197 65H328A46 46 0 1 1 328 157H61',2)}
    {rect(91,40,106,50,wash,ink,3)}{label(144,72,'1.8 kg')}
    {path('M71 90H235M80 96H226',1.7)}
    {arrow(89,65,20,65)}{label(51,49,'3 N',red)}
    {arrow(131,22,246,22,motion,true)}{label(258,28,'2.5 m/s²',motion,'start')}
    {path('M354 73L380 52',1,gray)}{label(357,50,'R12 mm',ink,'end',15)}
    {label(316,186,'0.00024 kg·m²',inside)}
    {label(151,133,'Drive η = 0.90',gray,'middle',15)}
  </>),
} satisfies Record<number,Drawing>
