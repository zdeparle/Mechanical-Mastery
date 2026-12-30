import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, span, hatch, support, hub, type Drawing} from '../../Ink'

const link=(x:number,y:number,u:number,v:number)=><g>{path('M'+x+' '+y+'L'+u+' '+v,16,ink)}{path('M'+x+' '+y+'L'+u+' '+v,12,wash)}{circle(x,y,5)}{circle(u,v,5)}</g>

export default {
  1:drawing("Traction wheel contact",
    "The smaller radius is 30 mm and the larger 75 mm. The pitch circles touch externally on the fixed line of centers. The drive supplies 3.0 N·m to the smaller wheel. The force at contact is unmarked.", 225, <>
    {circle(110,103,36,wash)}{circle(236,103,90,paper)}{axis(29,103,379,103)}
    {hub(110,103,8)}{hub(236,103,13)}
    {path('M110 103V67 M236 103L299.64 39.36H321',1,gray)}
    {label(105,48,'30 mm')}{label(356,46,'75 mm')}
    {label(88,166,'3.0 N·m',red)}{label(267,214,'Fixed axes',gray)}
  </>),
  2:drawing("Load and gauge station",
    "The point load acts 100 mm from the left bearing of a 400 mm span. The magnitude of the displacement measured there is 0.240 mm. The reference line is straight and the sketch gives one possible load sense.", 189, <>
    {rect(27,92,366,13,wash)}{support(50,99)}{support(370,99,true)}
    {arrow(130,17,130,92)}{label(147,35,'Load',red,'start')}
    {span(50,130,65,88,'100 mm')}
    {path('M130 106L152 130H171',1,gray)}{label(180,135,'0.240 mm',ink,'start')}
    {span(50,370,172,136,'400 mm')}
  </>),
  5:drawing("Hub at assembly",
    "The hub sits between a shaft shoulder on the left and a retaining ring on the right. Its starting gaps are 0.15 mm and 0.35 mm respectively. Clearances are exaggerated.", 193, <>
    {path('M22 61H117V85H392V123H117V147H22Z',1.7,ink,wash)}
    {axis(19,104,399,104)}
    {hatch(141,55,116,30)}{hatch(141,123,116,30)}{rect(313,60,13,25,wash)}{rect(313,123,13,25,wash)}
    {span(117,141,38,52,'0.15 mm')}{span(257,313,38,52,'0.35 mm')}
    {label(76,176,'Shoulder')}{label(201,175,'Hub')}{label(320,175,'Ring')}
  </>),
  6:drawing("Two link lines at a pin",
    "The rocker pivots at the lower fixed pin. It meets the coupler at the upper pin. The arc denotes the unknown acute transmission angle between their lines. The pose is schematic.", 224, <>
    {link(217,170,307,53)}{link(79,53,307,53)}{support(217,170)}
    {path('M253 53A54 54 0 0 0 274.08 95.79',1.5,red)}
    {label(235,85,'φ',red)}{label(159,35,'Coupler')}{label(303,142,'75 mm')}{label(140,159,'Rocker')}
    {label(332,203,'Angle NTS',gray)}
  </>),
  7:drawing("Two lengths to the floating end",
    "The common locating end is on the left. The nominal span to the floating station is 500 mm. The shaft warms by 35 K and the housing by 25 K. Initial offset and thermal changes are omitted.", 193, <>
    {rect(64,75,292,22,wash)}{hatch(64,133,292,16)}
    {axis(64,27,64,167)}{axis(356,27,356,167)}{span(64,356,46,68,'500 mm')}
    {label(210,91,'Shaft +35 K')}{label(213,124,'Housing +25 K')}
    {label(69,180,'Locator')}{label(348,180,'Floating')}
  </>),
  13:drawing("Separated base circles",
    "The base radii are 27 mm and 63 mm on centers 96 mm apart. Only the two base circles are shown. Their pitch circles and line of action are not specified.", 231, <>
    {circle(105,104,36.45,paper,inside,1.8)}{circle(234.6,104,85.05,paper,inside,1.8)}
    {axis(32,104,376,104)}{circle(105,104,3,ink)}{circle(234.6,104,3,ink)}
    {path('M105 104L79.226 78.226 M234.6 104L294.739 43.861',1.3,gray)}
    {label(55,67,'27 mm')}{label(335,47,'63 mm')}{span(105,234.6,217,116,'96 mm')}
  </>),
  18:drawing("Key at the hub interface",
    "A cross section shows an 8 mm key width and 3.0 mm usable bearing height above a 32 mm shaft. The key depth is schematic. The 6.0 mm combined unloaded length runs out of the section.", 240, <>
    {path('M192 73H228V100H192Z',1.5,ink,wash)}
    {path('M192 86.5V100H228V86.5A72 72 0 1 1 192 86.5',1.8)}
    {path('M228 73V86.5',3,red)}{axis(101,156,319,156)}
    {span(192,228,43,68,'8 mm')}
    {path('M233 73H279V86.5H233',1,gray)}{label(317,86,'3.0 mm',red)}
    {label(209,143,'32 mm')}{label(98,192,'6.0 mm',gray)}{label(88,216,'end loss',gray)}
  </>),
  20:drawing("Output wheel between bearings",
    "An end view shows the external 24 and 72 tooth pitch circles. In a separate shaft view the wheel is centered between bearings A and B. Face width and bearing spacing are schematic.", 212, <>
    {circle(39,102,21,wash)}{circle(123,102,63,paper)}{hub(39,102,6)}{hub(123,102,10)}
    {label(38,60,'24')}{label(125,67,'72')}
    {rect(295,39,18,126,wash)}
    {rect(220,96,168,12,paper)}{axis(203,102,405,102)}{support(236,102)}{support(372,102,true)}
    {label(237,88,'A')}{label(372,88,'B')}{label(304,25,'Center')}
    {label(95,195,'Pitch circles',gray)}{label(305,195,'Shaft · NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
