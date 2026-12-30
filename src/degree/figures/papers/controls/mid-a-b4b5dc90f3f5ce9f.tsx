import {drawing,arrow,circle,coil,label,path,rect,gray,ink,motion,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Actuator, load and biased sensor",
    "The 3.0 V reference enters a summing junction with negative feedback. A gain of 6 drives a 4 mm/V actuator. The load subtracts 1.5 mm before the true displacement is sensed. The return path scales by 0.50 V/mm and adds 0.20 V.",218,<>
    {circle(63,78,14)}{label(45,63,'+')}{label(79,106,'−')}
    {arrow(9,78,48,78,ink,false,1.6)}{label(32,40,'3.0 V')}
    {arrow(78,78,110,78,ink,false,1.6)}{rect(111,58,39,40)}
    {label(130,84,'6')}{arrow(151,78,181,78,ink,false,1.6)}
    {rect(182,58,82,40)}{label(223,84,'4 mm/V')}
    {arrow(265,78,295,78,ink,false,1.6)}{circle(310,78,14)}
    {label(287,65,'+')}{label(327,54,'−')}
    {arrow(310,29,310,63)}{label(299,24,'1.5 mm',red,'end')}
    {arrow(325,78,404,78,ink,false,1.6)}{circle(357,78,2.8,ink)}
    {label(377,64,'x')}
    {path('M357 78V148',1.6)}{arrow(357,148,321,148,ink,false,1.6)}
    {rect(207,128,113,40)}{label(263.5,154,'0.50 V/mm')}
    {arrow(206,148,162,148,ink,false,1.6)}
    {circle(147,148,14)}{label(171,137,'+')}{label(164,177,'+')}
    {arrow(147,195,147,163)}{label(161,205,'0.20 V',red,'start')}
    {path('M133 148H63',1.6)}{arrow(63,148,63,93,ink,false,1.6)}
  </>),
  3:drawing("Disturbance at the actuator input",
    "A zero reference and negative sensor feedback precede the gain of 4. Disturbance d = +3 is added after this gain and before plant P(s). The feedback path from y includes a sensor gain of 0.25.",185,<>
    {arrow(14,80,58,80,ink,false,1.6)}{label(33,61,'0')}
    {circle(73,80,14)}{label(54,67,'+')}{label(90,108,'−')}
    {arrow(88,80,120,80,ink,false,1.6)}{rect(121,60,45,40)}{label(143,85,'4')}
    {arrow(167,80,203,80,ink,false,1.6)}{circle(218,80,14)}
    {label(194,67,'+')}{label(235,56,'+')}
    {arrow(218,28,218,65)}{label(227,21,'d = +3',red,'start')}
    {arrow(233,80,266,80,ink,false,1.6)}{rect(267,60,65,40)}{label(299,85,'P(s)')}
    {arrow(333,80,403,80,ink,false,1.6)}{label(382,64,'y')}
    {circle(361,80,3,ink)}{path('M361 80V148',1.6)}
    {arrow(361,148,257,148,ink,false,1.6)}
    {rect(176,130,80,36)}{label(216,154,'0.25')}
    {path('M176 148H73',1.6)}{arrow(73,148,73,95,ink,false,1.6)}
  </>),
  8:drawing("Position servo at its target",
    "A 14 N spring load and up to 7 N of disturbance oppose a servo acting at the target. The actuator range is ±18 N. Arrows identify force directions only.",171,<>
    {rect(153,34,111,94,wash,ink,5)}{label(209,86,'Target')}
    {arrow(156,57,43,57)}{arrow(156,107,43,107)}
    {label(99,39,'14 N spring',red,'middle',15)}
    {label(100,91,'Up to 7 N',red,'middle',15)}
    {arrow(266,81,390,81)}{label(326,61,'Servo',red)}{label(326,107,'±18 N',red)}
    {label(210,158,'Force directions only',gray,'middle',14)}
  </>),
  9:drawing("Armature and shaft of a DC motor",
    "A positive current passes through the 2.0 Ω armature and enters the positive back-emf terminal. The motor turns at 60 rad/s against viscous drag and a constant 0.16 N·m load.",199,<>
    {path('M32 54H99 M202 54H235V78 M235 138V162H32',1.6)}
    {circle(32,54,3)}{circle(32,162,3)}
    {label(32,80,'+')}{label(32,115,'V')}{label(32,147,'−')}
    {arrow(39,54,91,54,red,false,1.6)}{label(68,40,'i',red)}
    {coil(99,54,202,4,7)}{label(150,34,'2.0 Ω')}
    {rect(262,101,117,14,wash)}
    {circle(235,108,30,wash)}{label(235,114,'M')}
    {label(189,93,'+')}{label(189,132,'−')}
    {label(175,113,'Back emf',gray,'end',15)}
    {path('M330 98Q372 67 333 61Q295 59 317 99',1.6,motion,'none','6 4')}
    {arrow(312,89,318,101,motion,true)}
    {label(334,45,'60 rad/s',motion)}
    {label(342,147,'Viscous drag')}{label(342,171,'+ 0.16 N·m',red)}
  </>),
} satisfies Record<number,Drawing>
