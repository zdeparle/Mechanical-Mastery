import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Required straight tip path",
    "In base coordinates the path joins (−0.50, 0.24) to (+0.40, 0.24) m above the shoulder O. The separate bars show the given lengths 0.55 and 0.25 m at the same scale.",222,<>
    {arrow(29,131,397,131,ink,true,1.4)}{arrow(225,145,225,12,ink,true,1.4)}
    {label(397,119,'x')}{label(239,22,'y')}
    {circle(225,131,5)}{label(210,150,'O')}
    {path('M65 54.2H353',2.6,inside)}
    {[65,353].map(x=><g key={x}>{circle(x,54.2,4,inside,inside)}</g>)}
    {label(85,39,'(−0.50, 0.24)',inside)}{label(332,39,'(+0.40, 0.24)',inside)}
    {label(27,102,'Axes in m',gray,'start',14)}
    {[176,80].map((w,i)=><g key={i}>
      {rect(i?270:44,169,w+10,10,wash,ink,5)}
      {circle(i?275:49,174,2.5)}{circle(i?355:225,174,2.5)}
      {label(i?315:137,204,i?'0.25 m':'0.55 m')}
    </g>)}
  </>),
  2:drawing("Base, camera and marker offset",
    "The camera origin is at (0.60, −0.15) m in the base. Camera x points up and camera y points left. The local target report is (0.18, 0.32) m. In a separate detail the wrist-to-tip offset is 0.05 m along base +x.",235,<>
    {arrow(54,75,398,75,ink,true,1.4)}{arrow(54,143,54,10,ink,true,1.4)}
    {label(384,61,'x')}{label(39,24,'y')}{label(38,93,'O')}
    {arrow(282,132,282,20,inside,true)}
    {arrow(282,132,141,132,inside,true)}
    {circle(282,132,4,inside,inside)}
    {label(296,30,'x(cam)',inside,'start')}{label(144,118,'y(cam)',inside)}
    {label(292,157,'(0.60, −0.15) m',inside)}
    {label(84,24,'Camera +90°',inside,'start',15)}
    {label(84,51,'Target (0.18, 0.32) m',inside,'start',14)}
    {path('M21 170H399',1,gray,'none','4 4')}
    {circle(121,211,5)}{circle(272,211,5,red,red)}
    {arrow(128,211,263,211,red,false,1.6)}
    {label(197,199,'+0.05 m',red)}{label(105,217,'Wrist',ink,'end')}{label(288,217,'Tip',red,'start')}
    {label(406,214,'Detail',gray,'end',13)}
  </>),
  3:drawing("Quarter turn about a fixed pivot",
    "The base axes intersect at O. A fixed pivot at (2, 1) m is the center of a positive 90 degree rotation. The arc shows the sense of rotation without locating a transformed origin.",212,<>
    {arrow(54,167,394,167,ink,true,1.4)}{arrow(54,184,54,16,ink,true,1.4)}
    {label(39,184,'O')}{label(396,188,'x')}{label(40,27,'y')}
    {path('M54 100H188V167',1,gray,'none','4 4')}
    {circle(188,100,7)}{circle(188,100,2,ink)}
    {label(188,130,'q')}
    {label(188,190,'2 m')}{label(42,105,'1 m',ink,'end')}
    {path('M196 100H256 M188 93V32',1,gray)}
    {path('M249 100A61 61 0 0 0 188 39',2,motion,'none','6 4')}
    {arrow(196,39.5,188,39,motion,true)}
    {label(267,51,'+90°',motion,'start')}
  </>),
  4:drawing("Relative angles and pen bracket",
    "The first joint is measured counterclockwise from base x and the second from the first link. A detail shows the pen offset 0.08 m on the positive y side of link two. The joint symbols are schematic.",242,<>
    {[29,234].map((x,i)=><g key={x} transform={`translate(${x} 119)`}>
      {path('M0 0H148',1,gray,'none','6 3')}
      <g transform={i?'rotate(-60)':'rotate(-30)'}>
        {rect(-8,-8,122,16,wash,ink,8)}{circle(106,0,4)}
      </g>
      {circle(0,0,7)}{circle(0,0,2,ink)}
      {path(i?'M61 0A61 61 0 0 0 30.5 -52.83':'M61 0A61 61 0 0 0 52.83 -30.5',1.6,motion,'none','5 3')}
      {label(104,-20,i?'+60°':'+30°',motion)}
      {label(72,21,i?'Link 1 axis':'Base x',gray,'middle',14)}
    </g>)}
    {label(73,37,'0.40 m')}{label(343,37,'0.30 m')}
    {path('M15 155H405',1,gray,'none','5 4')}
    {rect(75,208,154,13,wash,ink,6)}{circle(222,214.5,4)}
    {path('M222 210V173',2,inside)}{circle(222,173,4,red,red)}
    {label(211,181,'Pen',red,'end')}{label(236,199,'0.08 m · local +y',inside,'start',15)}
    {label(139,197,'Link 2',ink,'middle',14)}{label(388,226,'NTS',gray,'end',14)}
  </>),
  8:drawing("Two ink tips on one guide",
    "A rigid planar bar connects distinct tips A and B, shown aligned with an infinite horizontal guide in the rightward pose. No additional guide or travel stop is shown.",123,<>
    {path('M23 69H397',1.5,gray,'none','9 4')}
    {rect(103,54,214,30,wash,ink,15)}
    {label(210,74,'Rigid bar')}
    {[118,302].map((x,i)=><g key={x}>
      {circle(x,69,8,paper,inside)}{circle(x,69,3,inside,inside)}
      {label(x,38,i?'B':'A',inside)}
    </g>)}
    {label(210,112,'Horizontal guide',gray,'middle',15)}
  </>),
  9:drawing("Calibration and validation points",
    "The left sensor view shows A (0, 0), B (40, 0) and C (15, 20) mm. In the independent base view A and B are at (100, 70) and (100, 110) mm. C was measured at (83, 89) mm. The axes are parallel on the page and both scales are equal.",246,<>
    {label(107,24,'Sensor')}{label(313,24,'Base')}
    {path('M210 14V229',1,gray,'none','3 5')}
    {arrow(30,170,193,170,ink,true,1.3)}{arrow(30,170,30,57,ink,true,1.3)}
    {label(191,158,'x')}{label(43,62,'y')}
    {circle(30,170,4,inside,inside)}{circle(166,170,4,inside,inside)}{circle(81,102,4,red,red)}
    {label(28,192,'A')}{label(166,192,'B')}{label(81,89,'C',red)}
    {label(98,219,'40 mm',gray)}
    {path('M330 41V199M313 189H345M313 53H345',1,gray,'none','4 4')}
    {circle(330,189,4,inside,inside)}{circle(330,53,4,inside,inside)}{circle(272.2,124.4,4,red,red)}
    {label(348,195,'A')}{label(348,59,'B')}{label(257,119,'C',red)}
    {label(317,224,'C measured',red)}
  </>),
  10:drawing("Marked point in the base plane",
    "At A = (0.4, −0.2, 0) m the base velocity components are 0.8 m/s right and 0.5 m/s up. The angular velocity points in the positive z direction out of the page at 3 rad/s.",216,<>
    {arrow(58,71,392,71,ink,true,1.4)}{arrow(58,182,58,10,ink,true,1.4)}
    {label(43,25,'y')}{label(396,94,'x')}{label(44,92,'O')}
    {path('M58 151H218V71',1,gray,'none','5 4')}
    {circle(218,151,5,ink)}
    {arrow(226,151,338,151,motion,true)}{arrow(218,143,218,73,motion,true)}
    {label(281,136,'0.8 m/s',motion)}
    {label(235,100,'0.5 m/s',motion,'start')}
    {label(218,189,'A (0.4, −0.2) m')}
    {circle(139,34,9,paper,inside)}{circle(139,34,2.5,inside,inside)}
    {label(157,40,'3 rad/s along +z',inside,'start',15)}
  </>),
  11:drawing("Marker on an extended elbow",
    "Shoulder O, elbow E and nominal tip T are collinear at x = 0, 0.40 and 0.70 m. A transverse bracket places the marker M 0.10 m above T. The joint axes point out of the plane.",181,<>
    {rect(31,82,194,20,wash,ink,10)}
    {rect(205,82,150.5,20,wash,ink,10)}
    {path('M345.5 92V48.5',5,inside)}
    {axis(17,92,390,92)}
    {[41,215].map((x,i)=><g key={x}>
      {circle(x,92,11)}{circle(x,92,3,ink)}
      {label(x,69,i?'E':'O')}
    </g>)}
    {circle(345.5,48.5,5,red,red)}{circle(345.5,92,4)}
    {label(361,51,'M',red,'start')}{label(361,83,'T',ink,'start')}
    {label(331,43,'+0.10 m',inside,'end')}
    {span(41,345.5,165,142,'0.70 m')}{span(41,215,130,107,'0.40 m')}
  </>),
} satisfies Record<number,Drawing>
