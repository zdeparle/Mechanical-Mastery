import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Shoulder and circular tip path",
    "The shoulder O and path center C are 0.55 m apart. The required circle has radius 0.15 m. Two separate line segments show link lengths 0.60 m and 0.20 m, without placing the arm in a solved configuration.",211,<>
    {axis(24,74,390,74)}
    {circle(296,74,63,paper,inside,2)}{axis(223,74,368,74)}{axis(296,5,296,144)}
    {circle(65,74,7)}{circle(65,74,2,ink)}{label(65,56,'O')}
    {circle(296,74,3,ink)}{label(281,65,'C')}
    {arrow(296,74,340.55,29.45,ink,false,1.25)}{label(376,26,'R0.15 m',inside)}
    {span(65,296,147,87,'0.55 m')}
    {[252,84].map((w,i)=><g key={i}>
      {rect(24+i*280,161,w+10,10,wash,ink,5)}{circle(29+i*280,166,2.5)}
      {circle(29+i*280+w,166,2.5)}
      {label(29+i*280+w/2,196,i?'0.20 m':'0.60 m')}
    </g>)}
  </>),
  2:drawing("A tilted sensor in the base plane",
    "The sensor origin S has base coordinates (120, −50) mm and P lies at (160, 20) mm. The sensor x direction has components (0.6, 0.8) and its y direction has components (−0.8, 0.6) in the base.",215,<>
    {arrow(44,74,398,74,ink,true,1.4)}{arrow(44,180,44,14,ink,true,1.4)}
    {label(25,27,'y')}{label(388,99,'x')}{label(27,99,'O')}
    {circle(348,36,4,red,red)}{label(330,41,'P (160, 20)',red,'end')}
    {arrow(272,169,314,113,inside,true)}
    {arrow(272,169,200,115,inside,true)}
    {circle(272,169,4,inside,inside)}
    {label(322,123,'xₛ',inside,'start')}
    {label(190,119,'yₛ',inside,'end')}
    {label(275,199,'S (120, −50)',inside)}
    {label(30,199,'mm',gray)}
  </>),
  3:drawing("Screw axis in a side view",
    "In the x = 0.20 m plane the screw axis is the vertical line y = 0.10 m. The tracked point lies at y = 0.35 m and z = 0.50 m. Screw rotation is positive around +z and pitch is +0.012 m per radian.",245,<>
    {arrow(76,188,390,188,ink,true,1.45)}{arrow(76,188,76,17,ink,true,1.45)}
    {label(58,29,'z')}{label(397,193,'y')}
    {axis(104,13,104,204)}
    {path('M104 175V27',2,inside,'none','11 5')}
    {path('M104 48H174V188',1,gray,'none','4 4')}
    {circle(174,48,5,red,red)}
    {label(186,52,'P (0.35, 0.50)',red,'start')}
    {label(104,219,'0.10')}
    {path('M109 96H163',1,gray)}{label(174,101,'Axis +z',inside,'start')}
    {label(174,128,'+4 rad/s',motion,'start')}
    {label(174,152,'+0.012 m/rad',motion,'start')}
    {label(396,222,'x = 0.20 m',gray,'end')}
  </>),
  4:drawing("Pen on a rotating slide",
    "The guide rotates about O by q from base x. A block advances along the guide beyond a fixed length a. From the block a bracket of length b holds the pen on the positive local y side. The pose is schematic.",224,<>
    {arrow(49,177,394,177,ink,true,1.3)}
    {label(385,200,'Base x',ink,'end',15)}
    <g transform="translate(49 177) rotate(-21)">
      {rect(0,-7,303,14,wash,ink,3)}{axis(-16,0,318,0)}
      {rect(215,-16,47,32,wash,ink,2)}
      {path('M238.5 -16V-77',3,inside)}{circle(238.5,-77,5,red,red)}
      {label(251,-61,'Pen',red,'start')}
      {label(250,-34,'b',inside,'start')}
      {span(0,137,-30,-11,'a')}
      {arrow(137,-30,229,-30,motion,true)}
      {label(183,-38,'d',motion)}
    </g>
    {circle(49,177,8)}{circle(49,177,2.5,ink)}
    {path('M134 177A85 85 0 0 0 128.36 146.54',1.6,motion,'none','5 3')}
    {label(150,166,'q',motion)}{label(38,202,'O')}
    {label(357,146,'Schematic',gray)}
  </>),
  5:drawing("Tip target and holder direction",
    "The required tip is at (0.26, 0.48) m relative to shoulder O. A separate detail shows only the 0.10 m holder pointing from wrist to tip in direction (0.60, 0.80). The two link lengths are 0.50 and 0.30 m.",235,<>
    {arrow(40,177,177,177,ink,true,1.3)}{arrow(40,177,40,14,ink,true,1.3)}
    {label(24,28,'y')}{label(171,196,'x')}{label(26,196,'O')}
    {path('M40 52.2H107.6V177',1,gray,'none','4 4')}
    {circle(107.6,52.2,5,red,red)}
    {label(120,39,'(0.26, 0.48)',red)}
    {path('M198 16V196',1,gray,'none','4 4')}
    {label(305,29,'Holder detail',gray,'middle',15)}
    {arrow(257,153,324.2,63.4,inside,false,2.2)}
    {circle(257,153,4)}{label(257,177,'Wrist')}{label(335,65,'Tip',red,'start')}
    {label(310,121,'0.10 m',inside,'start')}
    {label(320,198,'(0.60, 0.80)',inside)}
    {label(105,220,'Links 0.50, 0.30 m',gray,'middle',15)}
  </>),
  8:drawing("Room, platform and camera bearings",
    "The platform points 30 degrees clockwise from room x. The camera lies 80 mm above the platform origin along room y. A separate camera detail shows the 200 mm vector along camera x at +75 degrees relative to the platform.",236,<>
    {arrow(40,152,190,152,ink,true,1.35)}{arrow(40,152,40,22,ink,true,1.35)}
    {label(24,33,'y')}{label(191,140,'x')}
    {circle(40,72,5,inside,inside)}{label(55,70,'Camera',inside,'start')}
    {label(59,115,'80 mm')}
    {arrow(40,152,151,216.09,motion,true)}
    {path('M96 152A56 56 0 0 1 88.5 180',1.4,motion)}
    {label(129,177,'−30°',motion)}
    {label(105,23,'Room',gray)}
    {path('M206 12V221',1,gray,'none','4 4')}
    {label(310,23,'Camera detail',gray,'middle',15)}
    {arrow(242,166,397,166,motion,true)}
    {label(319,188,'Platform x',motion,'middle',15)}
    {arrow(242,166,273.1,50.1,inside,false,2)}
    {path('M297 166A55 55 0 0 0 256.24 112.87',1.4,gray)}
    {label(306,123,'+75°')}
    {label(283,66,'200 mm',inside,'start')}
  </>),
  9:drawing("Two reporting origins and one spin axis",
    "Both frames have parallel axes. Along the base x axis are the origin O, the fixed spin axis at 0.15 m, the second origin O′ at 0.25 m and the pen at 0.40 m. The angular velocity is −2 rad/s.",208,<>
    {arrow(37,124,400,124,ink,true,1.4)}{arrow(37,124,37,24,ink,true,1.4)}
    {arrow(242,124,242,24,inside,true,1.4)}
    {arrow(242,124,360,124,inside,true,1.5)}
    {label(23,25,'y')}{label(258,26,'y′',inside)}{label(396,112,'x')}{label(343,112,'x′',inside)}
    {circle(160,124,8)}{circle(160,124,2.7,ink)}
    {circle(242,124,3,inside,inside)}
    {circle(365,124,5,red,red)}
    {path('M125 116A36 36 0 0 1 195 116',1.7,motion,'none','5 4')}{arrow(193,109,195,116,motion,true)}
    {label(160,71,'−2 rad/s',motion)}
    {[37,160,242,365].map((x,i)=><g key={x}>
      {label(x,154,['O','Axis','O′','Pen'][i])}
      {label(x,181,['0','0.15 m','0.25 m','0.40 m'][i],gray,'middle',15)}
    </g>)}
  </>),
  10:drawing("Encoder readings and local offsets",
    "Each joint is shown in its own incoming frame. The first reads +40 degrees with offset −10 degrees. The second reads −70 degrees with offset +10 degrees. The physical pose is not drawn.",224,<>
    {path('M209 14V207',1,gray,'none','4 4')}
    {label(102,24,'Joint 1')}{label(315,24,'Joint 2')}
    {arrow(44,134,188,134,ink,true,1.4)}{arrow(257,59,399,59,ink,true,1.4)}
    {arrow(44,134,132.1,60.08,inside,true)}{arrow(257,59,293.6,159.55,inside,true)}
    {path('M94 134A50 50 0 0 0 82.3 101.86 M307 59A50 50 0 0 1 274.1 105.98',1.4,gray)}
    {circle(44,134,4)}{circle(257,59,4)}
    {label(132,114,'+40°',inside)}{label(330,97,'−70°',inside)}
    {label(103,162,'Base x',gray,'middle',14)}{label(365,47,'Local x',gray,'middle',14)}
    {label(103,196,'Offset −10°',motion)}
    {label(314,196,'Offset +10°',motion)}
  </>),
} satisfies Record<number,Drawing>
