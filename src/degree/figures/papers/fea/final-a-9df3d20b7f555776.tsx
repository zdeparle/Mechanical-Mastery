import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,span,support,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Linear triangle in physical coordinates",
    "The nodes are at (0, 0), (40, 10) and (10, 30) mm. In that order their x displacements u are 0, 0.075 and 0.005 mm. The element is undeformed.",231,<>
    {arrow(71,181,384,181,ink,true,1.4)}{arrow(71,181,71,14,ink,true,1.4)}
    {label(393,202,'x')}{label(56,23,'y')}
    {path('M71 181L263 133L119 37Z',1.7,ink,wash)}
    {[[71,181],[263,133],[119,37]].map(([x,y])=><g key={x}>{circle(x,y,5)}</g>)}
    {label(38,170,'(0, 0)')}{label(69,206,'u = 0',motion)}
    {label(275,128,'(40, 10)',ink,'start')}{label(275,151,'u = 0.075',motion,'start')}
    {label(135,30,'(10, 30)',ink,'start')}{label(153,52,'u = 0.005',motion,'start')}
    {label(350,213,'Lengths in mm',gray,'end',14)}
  </>),
  4:drawing("Thermal link and film at one node",
    "A heater supplies 36 W to the unknown node. One link goes to a fixed 18 °C point at 2 W/K. A film of area 0.10 m² connects to 28 °C air, with h of 30 W/(m²·K).",193,<>
    {path('M54 94H298',2)}
    {circle(54,94,7)}{circle(210,94,7,inside,inside)}
    {rect(87,80,82,28)}{label(128,99,'2 W/K')}
    {rect(298,71,10,46)}
    {[0,1,2,3].map(k=><g key={k}>{path(`M315 ${77+11*k}q7 -6 14 0t14 0`,1.35,inside)}</g>)}
    {label(54,68,'18 °C')}{label(54,129,'Fixed',gray,'middle',14)}
    {arrow(210,21,210,81)}{label(223,42,'36 W',red,'start')}
    {label(210,123,'T')}
    {label(348,56,'28 °C air')}{label(308,142,'0.10 m²')}{label(308,168,'30 W/(m²·K)',inside)}
  </>),
  6:drawing("Two retained mass coordinates",
    "Two equal 2 kg masses move along parallel positive axes. Their displacements supply coordinates one and two of the given stiffness matrix. The sketch does not resolve the matrix into individual springs.",167,<>
    {axis(24,80,396,80)}
    {rect(54,56,95,48)}{rect(271,56,95,48)}
    {arrow(101,33,173,33,motion,true)}{arrow(318,33,390,33,motion,true)}
    {label(87,39,'u₁',motion)}{label(304,39,'u₂',motion)}
    {label(101,86,'2 kg')}{label(318,86,'2 kg')}
    {path('M101 105V130H181M319 105V130H239',1.5,inside)}
    {rect(181,115,58,30,paper,inside)}{label(210,136,'K',inside)}
  </>),
  9:drawing("Opposing end and line loads",
    "The bar is fixed at the left. The uniform distributed axial load of 0.004 kN/mm points left along its 500 mm length. A 4 kN end force points right.",155,<>
    {hatch(22,47,13,71)}
    {rect(35,74,275,24)}{label(173,92,'EA = 2000 kN')}
    {Array.from({length:6},(_,i)=><g key={i}>{arrow(75+45*i,49,43+45*i,49)}</g>)}
    {label(173,28,'0.004 kN/mm',red)}
    {arrow(310,86,401,86)}{label(355,71,'4 kN',red)}
    {span(35,310,138,107,'500 mm')}
  </>),
  11:drawing("Triangular edge loading about a point",
    "The upward line load rises linearly from zero at x = 0 to 600 N/m at x = 0.4 m. The reference point for moments lies on the same edge at x = 0.1 m. Only the end nodes are shown.",211,<>
    {rect(39,123,336,16)}{circle(39,131,5)}{circle(375,131,5)}
    {path('M39 119L375 23',1.7,red)}
    {[1,2,3,4,5,6,7].map(i=><g key={i}>{arrow(39+48*i,119,39+48*i,119-96*i/7,red,false,1.6)}</g>)}
    {label(284,30,'600 N/m',red)}
    {path('M116 124L130 138 M116 138L130 124',2,inside)}
    {label(123,163,'x = 0.1 m',inside)}
    {label(39,163,'0')}
    {label(370,163,'0.4 m')}
    {label(210,196,'×  moment reference',inside,'middle',15)}
  </>),
  13:drawing("Bar axes directed toward one joint",
    "Bar 1 approaches from below left in direction (0.6, 0.8) with stiffness 20 kN/mm. Bar 2 approaches from below right in direction (−0.8, 0.6) with stiffness 10 kN/mm. Member lengths are schematic.",235,<>
    {path('M104 179L206 43L350 151',10,ink)}
    {path('M104 179L206 43L350 151',7,wash)}
    {support(104,179)}{support(350,151)}{circle(206,43,6)}
    {arrow(105,147,167,64.33,inside,true,1.5)}{arrow(326,110,246,50,inside,true,1.5)}
    {label(89,42,'(0.6, 0.8)',inside)}{label(319,32,'(−0.8, 0.6)',inside)}
    {label(56,109,'20 kN/mm')}{label(265,143,'10 kN/mm')}
    {label(215,222,'Bar lengths schematic',gray,'middle',14)}
  </>),
  14:drawing("Parent square and mapped element",
    "The parent square spans −1 to +1 in both directions. The evaluation point is (0.5, −0.5) in ξ and η. The physical outline at the right follows the mapping, with matching corners numbered in order.",209,<>
    {rect(32,49,124,124)}
    {arrow(17,111,181,111,ink,true,1.25)}{arrow(94,183,94,22,ink,true,1.25)}
    {label(177,101,'ξ')}{label(108,30,'η')}
    {path('M94 142H125V111',1,gray,'none','4 3')}{circle(125,142,4,red,red)}
    {label(94,198,'(0.5, −0.5)',red)}
    {path('M255 151L375 136L405 61L225 76Z',1.6,ink,wash)}
    {[[44,165],[144,165],[144,68],[44,68],[264,141],[365,129],[390,80],[245,93]].map(([x,y],i)=><g key={i}>{label(x,y,String(i%4+1),inside,'middle',14)}</g>)}
    {label(318,41,'Physical plane',gray,'middle',15)}
    {arrow(176,134,222,119,gray,true,1.3)}
  </>),
  16:drawing("Two sections of a stepped tie",
    "In tension at 2.4 kN, the tie comprises a 30 mm interval of area 30 mm² and a 10 mm interval of area 20 mm². The shared node lies at the step.",160,<>
    {path('M75 57H276V65H343V97H276V105H75Z',1.6,ink,wash)}
    {path('M276 57V105',1.25,inside)}
    {[75,276,343].map(x=><g key={x}>{circle(x,81,4)}</g>)}
    {arrow(68,81,13,81)}{arrow(350,81,405,81)}
    {label(40,65,'2.4 kN',red,'middle',14)}{label(378,65,'2.4 kN',red,'middle',14)}
    {label(175,86,'30 mm²')}{label(310,86,'20 mm²',ink,'middle',14)}
    {span(75,276,141,109,'30 mm')}{span(276,343,141,109,'10 mm')}
    {label(276,22,'Shared node',inside,'middle',15)}{path('M276 29V53',1,inside)}
  </>),
  18:drawing("Unequal elements across a heated slab",
    "The insulated slab has uniform generation totaling 64 W. The end temperatures are 20 °C and 28 °C. The shared node is at L/4 and the temperature is requested at L/2. No temperature profile is drawn.",183,<>
    {rect(50,57,320,63)}{hatch(50,48,320,9)}{hatch(50,120,320,9)}
    {path('M130 57V120',1.6,inside)}
    {axis(33,88,387,88)}{path('M210 40V131',1.6,red,'none','6 3')}
    {[50,130,370].map(x=><g key={x}>{circle(x,88,5)}</g>)}
    {label(51,31,'20 °C')}{label(369,31,'28 °C')}
    {label(210,30,'L/2',red)}
    {label(50,154,'0')}{label(130,154,'L/4',inside)}{label(370,154,'L')}
    {label(260,155,'64 W total',ink,'middle',15)}
  </>),
  19:drawing("Spring approaching a penalty stop",
    "The spring has stiffness 250 N/mm. An initial gap of 0.4 mm separates its moving end from the stop. A 130 N force acts toward the contact. The penalty stiffness is 2750 N/mm.",162,<>
    {hatch(22,58,13,76)}
    {coil(35,96,209,9)}{rect(209,65,15,62)}
    {hatch(307,58,13,76)}
    {arrow(114,38,216,38)}{path('M216 43V65',1,gray,'none','4 4')}
    {label(104,43,'130 N',red,'end')}
    {span(224,307,43,61,'0.4 mm')}
    {label(122,138,'250 N/mm')}
    {label(365,72,'Stop')}
    {label(365,101,'2750',inside)}{label(365,127,'N/mm',inside)}
  </>),
} satisfies Record<number,Drawing>
