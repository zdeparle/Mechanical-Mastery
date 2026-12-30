import {drawing,arrow,axis,circle,coil,hatch,hub,label,path,rect,span,support,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Guide and rail before assembly",
    "The support at left and rail at right are represented as lateral springs of 0.80 and 1.20 kN/mm. Their free reference positions are 0.30 mm apart. No assembled position is shown.",172,<>
    {hatch(22,49,11,81)}{hatch(387,49,11,81)}
    {axis(12,89,408,89)}
    {coil(33,89,151,6,12)}{coil(269,89,387,6,12)}
    {rect(151,63,15,52)}{rect(254,63,15,52)}
    {span(166,254,42,59,'0.30 mm')}
    {label(92,51,'Support')}{label(328,51,'Rail')}
    {label(91,137,'0.80 kN/mm',inside)}{label(329,137,'1.20 kN/mm',inside)}
    {label(210,163,'Free positions',gray,'middle',14)}
  </>),
  3:drawing("Sled drive on two shaft speeds",
    "A motor drives the pulley through a rigid four to one reduction. Shaft inertias of 0.0015 and 0.0030 kg·m² are shown in the side view. In the end view a 60 mm radius pulley drives a 15 kg sled.",231,<>
    {rect(44,47,316,13,paper)}
    {rect(50,31,97,46,wash,ink,7)}{rect(187,22,61,64)}{rect(318,15,30,77)}
    {axis(20,53.5,50,53.5)}{axis(147,53.5,187,53.5)}{axis(248,53.5,390,53.5)}
    {label(99,58,'Motor')}{label(217,58,'4 to 1',ink,'middle',14)}
    {label(98,106,'0.0015',inside)}{label(334,114,'0.0030',inside)}
    {label(212,111,'J in kg·m²',gray,'middle',14)}
    {path('M20 128H400',1,gray,'none','3 4')}
    {hub(332,181,33)}
    {path('M120 148H332 A33 33 0 1 1 332 214H106',2)}
    {rect(46,138,90,21,wash,ink,3)}{label(91,154,'15 kg')}
    {path('M25 164H153',1.4)}
    {path('M304 197L267 186H249',1,gray)}
    {label(239,190,'R60 mm',ink,'end')}
  </>),
  4:drawing("Overhung belt pulley",
    "The pulley center is 80 mm past bearing B along the shaft. The bearing centers are 320 mm apart. An end view shows the two downward belt pulls of 650 N and 250 N. Upward is positive.",249,<>
    {rect(17,60,379,17)}
    {rect(348,34,24,69,wash,ink,3)}
    {axis(9,68.5,406,68.5)}
    {[40,296].map((x,i)=><g key={x}>
      {rect(x-16,52,32,33,paper,ink,2)}{path(`M${x-16} 60h32 M${x-16} 77h32`,1)}
      {support(x,85,i===1)}{axis(x,38,x,111)}
      {label(x,27,i?'B':'A')}
    </g>)}
    {axis(360,18,360,112)}
    {span(40,296,143,119,'320 mm')}{span(296,360,143,119,'80 mm')}
    {arrow(112,95,112,39,ink,true,1.5)}{label(124,43,'+y',gray,'start')}
    {hub(260,185,25)}{path('M235 199V185A25 25 0 0 1 285 185V199',2)}
    {arrow(235,197,235,238)}{arrow(285,197,285,238)}
    {label(224,231,'650 N',red,'end')}{label(296,231,'250 N',red,'start')}
    {label(26,190,'End view',gray,'start')}
  </>),
  6:drawing("Slide clearance at the right edge",
    "The outer span A encloses two blocks of the same dimension B and a part of width C. The gap g is shown enlarged. A is 50.00 ± 0.05 mm, C is 25.64 ± 0.03 mm and both B entries use 12.00 ± b mm.",198,<>
    {hatch(20,57,13,82)}{hatch(387,57,13,82)}
    {span(33,387,39,53,'A = 50.00 ± 0.05')}
    {rect(33,68,76,48)}{rect(109,68,161,48,paper)}{rect(270,68,76,48)}
    {label(71,98,'B',inside)}{label(189,98,'C')}{label(308,98,'B',inside)}
    {span(346,387,90,114,'g')}
    {path('M71 119V139H308V119',1,gray,'none','4 5')}
    {label(89,158,'B = 12.00 ± b',inside,'middle',15)}
    {label(292,158,'C = 25.64 ± 0.03',ink,'middle',15)}
    {label(210,188,'All lengths in mm · gap enlarged',gray,'middle',14)}
  </>),
  9:drawing("Compression beneath one plate",
    "Two springs move under a common plate. The schematic windings use the same wire and active count. Mean diameters are D and 1.20D. Spring A has an axial rate of 12 N/mm.",204,<>
    {rect(51,47,318,16,wash,ink,2)}{hatch(51,151,318,10)}
    {arrow(210,8,210,41,motion,true)}
    {[127,293].map((x,i)=><g key={x}>
      {axis(x,40,x,157)}
      <g transform={`translate(${x} 0) rotate(90)`}>{coil(63,0,151,6,i?36:30)}</g>
      {label(x,32,i?'B':'A')}
      {label(x,187,i?'1.20D':'D',inside)}
    </g>)}
    {label(79,122,'12 N/mm',ink,'end',14)}
  </>),
  12:drawing("Plate, probe and locating pin",
    "In the nominal plan the pivot is at O, the probe is at (0, 50) mm and the slot follows the local x axis. The pin nominally lies at (200, 0) mm. A separate enlarged detail shows its actual position at (200.20, +0.080) mm.",266,<>
    {path('M43 20H90V78H380V123H43Z',1.5,ink,wash)}
    {rect(262,91,102,18,paper,ink,9)}
    {axis(17,100,398,100)}{axis(66,7,66,129)}
    {circle(66,32,5,ink)}{circle(66,100,10)}{circle(66,100,3,ink)}
    {circle(338,100,9,wash)}
    {label(45,91,'O')}{label(104,37,'Probe (0, 50)',ink,'start')}
    {label(338,64,'(200, 0)')}{label(391,88,'x',gray)}
    {label(106,111,'Nominal',gray,'start',15)}
    {path('M25 143H395',1,gray,'none','4 4')}
    {axis(186,231,383,231)}{axis(220,251,220,168)}
    {circle(220,231,4,paper)}
    {path('M220 231H345V181',1,gray,'none','4 4')}{circle(345,181,5,red,red)}
    {label(329,173,'(200.20, +0.080)',red,'end',15)}
    {label(19,190,'Pin centers',ink,'start')}{label(19,214,'Enlarged',gray,'start',15)}
    {label(19,240,'All in mm',gray,'start',15)}{label(276,254,'Nominal',ink)}
  </>),
  13:drawing("Effective lengths under the bolt head",
    "The shank has effective area 80 mm² over a length of 30 mm. The threaded portion has tensile area 50 mm² over 20 mm. Both bridge the same compressed stack, modeled as 600 kN/mm. Areas are schematic.",208,<>
    {hatch(76,57,152,28)}{hatch(228,57,101,28)}
    {hatch(76,133,152,28)}{hatch(228,133,101,28)}
    {rect(50,45,26,129,wash,ink,3)}{rect(329,53,30,111,wash,ink,3)}
    {rect(76,91,152,36)}
    {rect(228,95,101,28,paper)}
    {[0,7].map(i=><g key={i}>{path(`M${233+12*i} 120l5 -22`,1,gray)}</g>)}
    {axis(28,109,93,109)}{axis(309,109,388,109)}
    {label(152,114,'80 mm²')}{label(278,114,'50 mm²')}
    {span(76,228,36,54,'30 mm')}{span(228,329,36,54,'20 mm')}
    {label(210,193,'Member stiffness 600 kN/mm',inside)}
  </>),
  17:drawing("Offset above the group center",
    "Two equal fasteners lie on the vertical axis at y = +60 and −60 mm. A 3.6 kN force acts to the right on a line at unknown height e above O. The arm is schematic.",222,<>
    {rect(73,12,234,197,wash,ink,15)}{axis(170,5,170,216)}{axis(34,111,382,111)}
    {[39,183].map(y=><g key={y}>
     {circle(170,y,14)}{circle(170,y,9,wash)}{path(`M150 ${y}h40 M170 ${y-19}v38`,1,gray)}
    </g>)}
    {label(144,45,'+60 mm',ink,'end',15)}{label(144,189,'−60 mm',ink,'end',15)}
    {circle(170,111,3,ink)}{label(153,102,'O')}
    {path('M170 66H283M228 66V111M225 74L228 66L231 74M225 103L228 111L231 103',1,gray)}
    {label(240,94,'e')}{arrow(281,66,399,66)}{label(359,50,'3.6 kN',red)}
    {label(233,158,'e schematic',gray,'middle',14)}
  </>),
  20:drawing("Inspection sled and drive pulley",
    "A 32 kg sled accelerates rightward at 2.5 m/s² against 48 N of drag. The belt passes over a drive pulley of radius 50 mm and inertia 0.0060 kg·m². The drive offers a peak torque of 7.5 N·m.",214,<>
    {rect(113,49,107,53,wash,ink,3)}{label(166,81,'32 kg')}
    {path('M85 102H242 M111 109H225',1.6)}
    {arrow(139,29,224,29,motion,true)}{label(235,34,'2.5 m/s²',motion,'start')}
    {arrow(110,75,22,75)}{label(61,62,'48 N',red)}
    {hub(338,119,44)}{path('M220 75H338A44 44 0 1 1 338 163H156',2)}
    {path('M301 142L258 132H243',1,gray)}
    {label(234,137,'R50 mm',ink,'end')}
    {label(146,193,'0.0060 kg·m²',inside)}{label(330,193,'7.5 N·m peak',red)}
  </>),
} satisfies Record<number,Drawing>
