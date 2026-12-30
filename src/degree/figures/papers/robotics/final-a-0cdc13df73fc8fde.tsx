import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Required wrench on the board",
    "The tip lies 0.35 m right and 0.10 m above the shoulder O. On the board it exerts a rightward component of 12 N, a downward component of 20 N and a counterclockwise couple of 1.2 N·m.",224,<>
    {arrow(47,127,393,127,ink,true,1.35)}{arrow(47,127,47,16,ink,true,1.35)}
    {label(28,31,'y')}{label(399,149,'x')}{circle(47,127,5)}{label(31,149,'O')}
    {path('M47 65H264V127',1,gray,'none','4 4')}
    {label(121,53,'0.10 m')}{span(47,264,177,133,'0.35 m')}
    {circle(264,65,5,ink)}
    {arrow(272,65,344,65)}{label(352,70,'12 N',red,'start')}
    {arrow(264,73,264,193)}{label(275,192,'20 N',red,'start')}
    {path('M287 44A31 31 0 1 0 241 86',2,red)}{arrow(236,78,242,87)}
    {label(211,24,'1.2 N·m',red)}
  </>),
  4:drawing("Gauge path and stationary disk",
    "The 13 mm radius gauge center follows a straight segment from (30, 40) to (150, 130) mm. The fixed disk has radius 18 mm and center (180, 170) mm. A point marks the stop and the moving gauge is drawn only at the start.",227,<>
    {circle(110,178,14.3,wash,ink)}
    {circle(275,35,19.8,wash,ink)}
    {path('M250 35H300M275 10V60',1,gray)}
    {arrow(110,178,233,85.75,motion,true)}
    {circle(110,178,3,ink)}{circle(242,79,4,inside,inside)}
    {label(119,212,'(30, 40)')}
    {label(94,164,'R13',ink,'end')}
    {label(254,100,'(150, 130)',inside,'start')}
    {label(304,30,'(180, 170)',ink,'start',15)}{label(305,52,'R18',ink,'start')}
    {label(344,210,'mm',gray)}
  </>),
  6:drawing("Normal compliance at first touch",
    "In the normal direction the pen servo has stiffness 600 N/m and the pad has stiffness 1500 N/m. The unloaded faces meet at the indicated plane. Commanded advance from first contact is 7 mm.",191,<>
    {rect(38,72,13,61)}{rect(199,73,11,59)}
    {hatch(210,65,13,75)}{hatch(369,65,13,75)}
    {coil(51,102,199,7)}{coil(223,102,369,7)}
    {axis(210,24,210,166)}
    {label(125,77,'Pen')}{label(296,77,'Pad')}
    {label(126,135,'600 N/m')}{label(296,135,'1500 N/m')}
    {arrow(43,46,151,46,motion,true)}
    {label(112,31,'7 mm command',motion)}
    {label(210,181,'First contact',gray,'middle',15)}
  </>),
  7:drawing("Room to platform to arm mount",
    "In room axes the base origin is (0.5, −0.1) m and the base is turned +90 degrees. The right view uses the base axes as reference. The mount lies at (0.1, 0.2) m in the base with a relative rotation of −90 degrees. The reported tip pair is in mount coordinates.",247,<>
    {path('M212 14V227',1,gray,'none','4 4')}
    {label(111,24,'Room')}{label(313,24,'Base')}
    {arrow(30,117,190,117,ink,true,1.3)}{arrow(30,165,30,43,ink,true,1.3)}
    {label(185,105,'x')}{label(18,49,'y')}
    {arrow(145,140,145,62,inside,true)}{arrow(145,140,70,140,inside,true)}
    {circle(145,140,4,inside,inside)}
    {label(136,59,'xB',inside,'end')}{label(61,156,'yB',inside)}
    {label(108,184,'(0.5, −0.1)',inside)}
    {arrow(247,166,401,166,inside,true,1.4)}{arrow(247,166,247,42,inside,true,1.4)}
    {label(395,187,'xB',inside)}{label(233,49,'yB',inside)}
    {arrow(291,78,291,149,motion,true)}{arrow(291,78,378,78,motion,true)}
    {circle(291,78,4,motion,motion)}
    {label(310,141,'xM',motion)}{label(393,84,'yM',motion)}
    {label(321,60,'(0.1, 0.2)',motion)}
    {label(318,216,'Tip (0.3, 0.05)',motion,'middle',15)}
    {label(112,216,'Coordinates in m',gray,'middle',14)}
  </>),
  9:drawing("Pen and off-center axis before rotation",
    "The initial pen lies at (0.40, 0.10) m. A fixed positive z axis passes through (0.15, −0.05) m. The arc gives the counterclockwise sense and does not locate the endpoint.",225,<>
    {arrow(38,124,395,124,ink,true,1.3)}{arrow(38,206,38,12,ink,true,1.3)}
    {label(396,145,'x')}{label(22,24,'y')}
    {circle(134,156,8)}{circle(134,156,2.5,ink)}
    {path('M141 151.8L294 60',1.4,gray,'none','5 3')}
    {circle(294,60,5,red,red)}
    {label(288,40,'(0.40, 0.10) m',red)}
    {label(142,201,'(0.15, −0.05) m')}
    {path('M149 182A30 30 0 0 0 160 141',1.8,motion,'none','5 3')}
    {arrow(163.5,149,160,141,motion,true)}
    {label(192,168,'+90°',motion,'start')}
  </>),
  11:drawing("Three local joint readings",
    "Three separate insets use the incoming axis of each joint as the horizontal reference. Relative readings are +90, −90 and −90 degrees. Link lengths are 0.20, 0.25 and 0.10 m. The felt tip continues another 0.03 m along the third link.",213,<>
    {path('M138 13V183M274 13V183',1,gray,'none','4 4')}
    {[32,168,304].map((x,i)=><g key={x} transform={`translate(${x} ${i?57:141})`}>
      {arrow(0,0,84,0,ink,true,1.3)}
      {rect(-6,i?0:-79,12,i===2?57:79,wash,ink,5)}
      {circle(0,0,6)}
      {path(i?'M35 0A35 35 0 0 1 0 35':'M35 0A35 35 0 0 0 0 -35',1.5,motion,'none','4 3')}
      {label(57,i?41:-30,i?'−90°':'+90°',motion)}
    </g>)}
    {[72,207,344].map((x,i)=><g key={x}>{label(x,29,['0.20 m','0.25 m','0.10 m'][i])}</g>)}
    {path('M304 114V139',3,red)}{circle(304,139,3,red,red)}
    {label(317,136,'+0.03 m',red,'start',15)}
    {label(210,195,'Incoming axes horizontal · NTS',gray,'middle',14)}
  </>),
  12:drawing("Block held between two pads",
    "Two pads at equal heights press inward on the sides of a block. Normal loads are capped at 40 N per pad. The block weighs 30 N, acting centrally. Both friction coefficients are 0.30.",198,<>
    {rect(144,33,132,106,wash,ink,3)}
    {hatch(125,60,19,52)}{hatch(276,60,19,52)}
    {arrow(36,86,123,86)}{arrow(384,86,297,86)}
    {label(78,67,'≤ 40 N',red)}{label(342,67,'≤ 40 N',red)}
    {label(77,137,'μ = 0.30')}{label(343,137,'μ = 0.30')}
    {circle(210,86,3,ink)}{arrow(210,91,210,181)}
    {label(224,174,'30 N',red,'start')}
  </>),
  19:drawing("Wheel travels in the starting frame",
    "The wheel centers are 0.50 m apart. The initial body x direction is forward and y points left. Labels report the path lengths of the left and right wheels over the same interval, without plotting the motion.",213,<>
    {rect(121,40,152,111,wash,ink,8)}
    {rect(147,28,100,24,paper,ink,4)}{rect(147,139,100,24,paper,ink,4)}
    {axis(197,18,197,183)}
    {arrow(197,95.5,342,95.5,ink,true,1.6)}
    {arrow(197,95.5,197,8,ink,true,1.6)}
    {label(353,101,'+x',ink,'start')}{label(214,19,'+y',ink,'start')}
    {circle(197,95.5,4)}
    {label(283,46,'Left 0.30 m',inside,'start')}{label(283,156,'Right 0.60 m',inside,'start')}
    {path('M115 40H61M115 151H61M67 40V151 M64 48L67 40L70 48 M64 143L67 151L70 143',1,gray)}
    {label(66,101,'0.50 m')}{label(210,202,'Travel along each wheel path',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
