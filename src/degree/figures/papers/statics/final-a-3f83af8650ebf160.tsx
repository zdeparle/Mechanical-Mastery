import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, span, hatch, support, coil, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const turn=(x:number,y:number,cw=true,color=red)=><g transform={`translate(`+x+` `+y+`) scale(`+(cw?1:-1)+` 1)`}>{path('M-16 0A16 16 0 1 1 0 16',1.8,color)}{path('M0 16L9 12V20Z',1.45,color,color)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const bar=(d:string)=><g>{path(d,9)}{path(d,5,wash)}</g>
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>

export default {
  1:drawing("Two lever stages",
    "A 40 N downward effort is 240 mm left of pin A. The horizontal connecting link is 80 mm above A and 50 mm above pin B. The workpiece force acts horizontally 20 mm above B. The lever contours and spacing are schematic.", 225, <>
    {bar('M25 144H205V84 M284 84V121.5 M284 106.5H328')}
    {path('M205 84H284',5,inside)}
    {node(205,84)}{node(284,84)}
    {support(205,144)}{support(284,121.5)}
    {arrow(25,48,25,139)}{label(37,33,'40 N',red)}
    {axis(321,106.5,392,106.5)}{circle(328,106.5,3,ink)}
    {label(222,159,'A')}{label(313,145,'B')}
    {height(146,84,144,199,'80 mm')}{height(246,84,121.5,276,'50 mm')}
    {path('M349 106.5V121.5H312 M349 121.5V160',1,gray)}
    {label(369,179,'20 mm')}{span(25,205,206,177,'240 mm')}
    {label(341,72,'Contact',gray)}
  </>),
  2:drawing("Right portion of a bent member",
    "The cut lies at the origin. A horizontal run at y = 0.600 m carries 200 N/m downward from x = 0.600 to 1.20 m. The end force is (120, −300) N and the free couple is clockwise. The shape up to the loaded run is illustrative.", 287, <>
    {bar('M65 211H205V71H345')}
    {path('M61 196L69 226 M66 196L74 226',1.8,inside)}
    {path('M205 32H345',1.5,red)}
    {[205,240,275,310,345].map(x=><g key={x}>{arrow(x,32,x,64,red,false,1.55)}</g>)}
    {arrow(345,71,381,161)}{label(277,23,'200 N/m',red)}
    {label(329,188,'(120, −300) N',red)}
    {turn(125,132)}{label(124,103,'40 N·m',red)}
    {label(55,243,'O')}{label(65,180,'Cut',inside)}
    {label(278,108,'(1.20, 0.600) m')}
    {span(65,205,263,231,'0.600 m')}
  </>),
  4:drawing("Triangular loading",
    "Downward intensity increases linearly from zero above the left pin to 12.0 kN/m above the right roller. The support spacing is 6.00 m.", 224, <>
    {beam(38,378,143)}
    {support(38,143)}{support(378,143,true)}
    {path('M38 130L378 31',1.5,red)}
    {[1,2,3,4,5,6,7,8,9,10].map(i=><g key={i}>{arrow(38+34*i,130-9.9*i,38+34*i,129,red,false,1.6)}</g>)}
    {label(342,21,'12.0 kN/m',red)}
    {span(38,378,211,181,'6.00 m')}
  </>),
  5:drawing("Carriage and drive",
    "The footprint is 0.90 m wide. Weight W acts 0.15 m right of center. The horizontal drive P acts rightward 0.80 m above the floor. A counterclockwise couple of (0.20 m)P accompanies the drive.", 299, <>
    {hatch(38,204,334,16)}
    {rect(106,39,180,165,wash)}
    {axis(196,59,196,238)}
    {arrow(27,44,104,44)}{label(49,25,'P',red)}
    {arrow(226,67,226,179)}{label(250,99,'W',red)}
    {turn(147,115,false)}{label(156,157,'(0.20 m)P',red)}
    {height(358,44,204,291,'0.80 m')}{span(106,286,275,228,'0.90 m')}
    {path('M196 43V26H226V43 M226 26H276',1,gray)}
    {label(310,29,'0.15 m')}
  </>),
  6:drawing("Brake band contact",
    "A band follows 220° of a 0.160 m radius drum. The upper free span is labeled with the given 140 N slack-side tension. This orientation is illustrative and no impending rotation is imposed.", 250, <>
    {circle(132,126,86,wash)}
    {path('M362 118.193L161.414 45.185A86 86 0 1 0 161.414 206.814L362 133.806',3,inside)}
    {path('M161.414 45.185L132 126L161.414 206.814',1.2,gray,'none','4 4')}
    {path('M149.1 79.015A50 50 0 1 0 149.1 172.985',1.3,red)}
    {label(80,132,'220°',red)}{circle(132,126,5,paper)}
    {label(314,73,'140 N · slack')}{label(307,192,'Other span',gray)}
    {label(141,239,'R = 0.160 m')}
  </>),
  7:drawing("Collar and extension spring",
    "A smooth rod rises three units for every four to the right. A collar on the rod carries a 600 N weight. A horizontal spring of stiffness 800 N/m runs from the collar to the wall at its current length of 0.950 m.", 257, <>
    {bar('M32 210L264 36')}
    <g transform="translate(152 120) rotate(-36.87)">{rect(-24,-15,48,30,paper,ink,4)}</g>
    {hatch(383,81,16,78)}
    {coil(171,120,383,8,10)}
    {arrow(152,120,152,218)}{node(152,120)}
    {label(197,218,'600 N',red)}{label(284,149,'800 N/m')}
    {span(171,383,78,110,'0.950 m')}
    {path('M46 166V115H114',1.3,gray)}{label(27,146,'3')}{label(80,103,'4')}
  </>),
  10:drawing("Force on an elliptical path",
    "At input angle θ = 60° the loaded point lies in the first quadrant of an ellipse. Its semiaxes are 0.120 m and 0.080 m. The applied force has components 200 N right and 150 N down. The holding couple is omitted.", 254, <>
    {axis(24,127,396,127)}{axis(185,7,185,244)}
    {path('M41 127A144 96 0 1 0 329 127A144 96 0 1 0 41 127Z',1.8)}
    {arrow(257,43.862,361,121.862)}{circle(257,43.862,5,red,red)}
    {label(303,22,'θ = 60°')}{label(185,100,'200 N, −150 N',red)}
    {label(346,199,'x 0.120 m',gray)}{label(346,220,'y 0.080 m',gray)}
    {label(397,113,'x')}{label(171,23,'y')}
  </>),
  11:drawing("Pin A and captive roller guides B and C",
    "A horizontal beam of length L is pinned at A on the left. B is at midspan and C is at the right end. Each guide has a roller above the beam and another below. The pair prevents vertical motion while allowing rotation and horizontal travel. Load P points downward a distance a from A, between A and B.", 183, <>
    {beam(42,378,82)}{support(42,82)}
    {[210,378].map(x=><g key={x} transform={'translate('+x+' 0)'}>
      {hatch(-20,38,40,8)}{hatch(-20,105,40,8)}
      {path('M-12 46H12L5 64H-5Z M-12 105H12L5 87H-5Z',1.4,ink,wash)}
      {circle(0,61,8)}{circle(0,90,8)}
      {circle(0,61,2.4,wash)}{circle(0,90,2.4,wash)}
    </g>)}
    {span(42,112,27,60,'a')}{arrow(112,31,112,68)}{label(130,51,'P',red)}
    {label(42,132,'A')}{label(210,132,'B')}{label(378,132,'C')}
    {span(42,210,165,141,'L/2')}{span(210,378,165,141,'L/2')}
  </>),
  13:drawing("Spindle in side view",
    "In the xz view the spindle is supported at O and at B, 1.20 m above O. The 160 N weight acts at x = 0.500 m and z = 0.600 m. The 60 N force points right at z = 0.800 m. The spin stop is omitted and force arrows have independent scales.", 282, <>
    {bar('M163 240V24 M163 138H248')}
    {rect(140,24,46,24,paper,ink,4)}{circle(163,240,11,wash,ink,2)}
    {axis(163,14,163,257)}{axis(158,240,307,240)}
    {arrow(163,104,226.75,104)}{arrow(248,138,248,217)}
    {label(289,100,'60 N',red)}{label(292,185,'160 N',red)}
    {label(124,40,'B')}{label(135,249,'O')}
    {height(52,36,240,114,'1.20 m')}
    {span(163,248,269,250,'0.500 m')}
    {label(344,64,'z = 0.800 m',gray)}{path('M239 104L274 59H286',1,gray)}
    {label(342,143,'z = 0.600 m',gray)}
    {cartAxes(330,250,'x','z')}
  </>),
  14:drawing("Left portion at S",
    "At the right end of the left beam piece, the reported 12 kN tensile force acts rightward and the reported 5 kN shear acts upward. The reported 3 kN·m couple is clockwise. No right piece is shown.", 203, <>
    {rect(34,100,188,39,wash)}{axis(25,119.5,389,119.5)}
    {path('M222 88V153',2,inside)}
    {arrow(222,119.5,362,119.5,inside)}{arrow(222,119.5,222,38,inside)}
    {turn(280,68,true,inside)}
    {label(217,24,'5 kN',inside)}{label(349,90,'12 kN',inside)}
    {label(349,62,'3 kN·m',inside)}{label(223,175,'S')}{label(122,125,'Left portion')}
  </>),
  16:drawing("Web and flange",
    "A centered 20 mm web runs from y = 0 to 80 mm. A 100 mm flange spans y = 80 to 100 mm. A dashed line marks their common boundary.", 295, <>
    {path('M110 54H310V94H230V254H190V94H110Z',2,ink,wash)}
    {path('M190 94H230',1.35,inside,'none','5 4')}
    {axis(210,46,210,265)}
    {span(110,310,34,54,'100 mm')}{span(190,230,285,255,'20 mm')}
    {height(87,94,254,186,'80 mm')}{height(356,54,94,314,'20 mm')}
  </>),
  17:drawing("Plate with an edge notch",
    "The original rectangular boundary is 100 by 80 mm. A semicircle of radius 20 mm is removed from the right edge with diameter centered at the edge midpoint. The origin is the lower left corner.", 257, <>
    {path('M93 28H333V76A48 48 0 0 0 333 172V220H93Z',1.8,ink,wash)}
    {axis(333,69,333,178)}{axis(266,124,391,124)}
    {circle(333,124,3,ink)}
    {height(53,28,220,92,'80 mm')}{span(93,333,247,222,'100 mm')}
    {path('M299 90L344 57H362',1.1,gray)}{label(375,45,'R20 mm')}
    {label(76,229,'O')}
  </>),
  19:drawing("Ladder at a smooth wall",
    "A 5.00 m uniform ladder runs from the foot to a smooth wall 3.00 m away horizontally. The person is modeled by a 600 N point load at variable station s from the foot. The station drawn is illustrative. The ladder weighs 200 N.", 317, <>
    {hatch(281,22,17,232)}{hatch(62,254,236,15)}
    {bar('M116 254L281 34')}
    {arrow(236,28,236,88,red)}{circle(236,94,4,red,red)}
    {label(179,25,'600 N',red)}
    {label(88,100,'Ladder')}{label(88,122,'200 N')}{path('M128 116L189 151',1.1,gray)}
    {path('M128 263L248 103 M117 254L132 265 M237 95L253 107',1.25,inside)}
    {label(207,186,'s',inside)}
    {label(175,70,'5.00 m')}{label(347,60,'Smooth')}{label(347,81,'wall')}
    {span(116,281,300,269,'3.00 m')}{label(74,239,'Foot')}
  </>),
  20:drawing("Springs at the pivot and tip",
    "A vertical 2.00 m rod pivots at its foot. A torsional spring at that pin and a horizontal 25 N/m spring at the tip are both relaxed in this position. A guide permits vertical slip at the tip. The 80 N weight acts at the tip and the rod weighs 120 N.", 285, <>
    {bar('M159 225V47')}
    {support(159,225)}{circle(159,47,11,wash,ink,2)}
    {path('M159 225a7 7 0 0 1 14 0a14 14 0 0 1 -28 0a21 21 0 0 1 42 0',2,inside)}
    {path('M145 19V75 M173 19V75',2)}
    {coil(173,47,367,8,10)}{hatch(367,18,16,60)}
    {label(270,30,'25 N/m')}{label(99,41,'80 N')}
    {height(47,47,225,74,'2.00 m')}
    {label(239,136,'Rod 120 N')}{path('M166 129H182',1,gray)}
    {label(293,232,'Torsional spring',inside)}{path('M188 226H207',1,inside)}
  </>),
} satisfies Record<number,Drawing>
