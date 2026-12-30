import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, hub, type Drawing} from '../../Ink'

const link=(x:number,y:number,u:number,v:number)=><g>{path('M'+x+' '+y+'L'+u+' '+v,16,ink)}{path('M'+x+' '+y+'L'+u+' '+v,12,wash)}{circle(x,y,5)}{circle(u,v,5)}</g>
const planetary=(s:number,p:number)=><g>{circle(153,123,s+2*p+9,wash)}{circle(153,123,s+2*p,paper)}{circle(153,123,s,wash)}{circle(153+s+p,123,p,paper,inside,1.8)}{axis(28,123,278,123)}{link(153,123,153+s+p,123)}{path('M153 70V88 M238 66L277 39H294 M182 131L207 171H283',1,gray)}{label(287,177,'Carrier',ink,'start')}</g>

export default {
  1:drawing("Three links at a free pin",
    "Three rigid links meet at X. Their shared pin has no ground connection at this location. The arms are drawn in one illustrative position.", 181, <>
    {link(72,143,206,99)}{link(181,21,206,99)}{link(355,117,206,99)}
    {hub(206,99,14)}{label(228,84,'X',red)}
    {label(111,112,'1')}{label(169,62,'2')}{label(280,96,'3')}{label(367,164,'NTS',gray)}
  </>),
  2:drawing("Directed baseline from A to D",
    "At this pose A is at (10, 20) mm and D at (70, 100) mm. The line is oriented from A toward D. Both unknown links have length 65 mm. B is omitted.", 236, <>
    {path('M76 20V205H373',1.2)}{axis(94,169,202,25)}
    {circle(94,169,5)}{circle(202,25,5)}{arrow(114,142.333,183,50.333,green,true)}
    {label(108,190,'A (10, 20)',ink,'start')}{label(216,34,'D (70, 100)',ink,'start')}
    {label(53,27,'y')}{label(388,211,'x')}{label(296,150,'AB = DB = 65 mm',gray)}{label(296,175,'Axes in mm',gray)}
  </>),
  3:drawing("Crank at zero angle",
    "The crank of length 30 mm points right. A 100 mm rod reaches the slider to its right on a guide 20 mm above the shaft. The input rotates counterclockwise.", 205, <>
    {path('M243 75H378M243 105H378',1.7)}{axis(172,90,396,90)}
    {rect(297,75,50,30,wash,ink,3)}
    {link(66,130,126,130)}{link(126,130,321.959,90)}{hub(66,130,13)}
    {label(53,154,'O')}{label(127,111,'A')}{label(323,62,'B')}{label(191,74,'100 mm')}
    {path('M49 82A50 50 0 0 0 18 119',1.7,motion,'none','6 4')}{arrow(19,115,16,130,motion)}
    {label(91,62,'40 rad/s',motion)}
    {span(66,126,187,153,'30 mm')}
    {path('M137 130H373V90',1,gray)}{label(366,155,'20 mm')}
  </>),
  6:drawing("Planetary speed data",
    "In plan the central sun has 30 teeth. One matching planet on the carrier touches both the sun and 90-tooth ring. The ring speed is +420 rpm and carrier speed +240 rpm in one convention.", 252, <>
    {planetary(32,32)}
    {label(153,49,'Sun')}{label(153,72,'30 teeth')}
    {label(298,43,'90 teeth',ink,'start')}{label(298,66,'+420 rpm',motion,'start')}
    {label(287,199,'+240 rpm',motion,'start')}{label(311,112,'Planet',inside,'start')}
    {path('M213 108L275 106H303',1,inside)}
  </>),
  7:drawing("Local curvature at contact",
    "In transverse section the two convex flanks meet at the marked point. Their local circular approximations have radii 18 and 9 mm. The usable 20 mm face width runs out of the plane.", 220, <>
    {path('M201.2497 19A126 126 0 0 1 201.2497 141 M264.252 19A63 63 0 0 0 264.252 141',2)}
    {axis(41,80,375,80)}{circle(91,80,4,ink)}{circle(280,80,4,ink)}{circle(217,80,4,red,red)}
    {span(91,217,160,93,'18 mm')}{span(217,280,160,93,'9 mm')}
    {label(213,198,'Face width out of plane 20 mm',gray)}
  </>),
  11:drawing("Tip relief on the contact path",
    "A straight reference shows the theoretical 10.40 mm path. A short interval of 0.26 mm at its end is removed. The 6.50 mm base pitch below uses the same length scale.", 183, <>
    {span(43,355,33,69,'10.40 mm')}
    {rect(43,69,304.2,11,wash)}{rect(347.2,69,7.8,11,red,red)}
    {path('M351 82L366 109H327',1,gray)}{label(317,115,'0.26 mm',red,'end')}
    {span(43,238,148,127,'6.50 mm')}{label(249,154,'Base pitch',gray,'start')}
  </>),
  12:drawing("External and internal stages",
    "The first view shows external pitch circles for the 24-tooth pinion and 54-tooth wheel. The second shows the 20-tooth pinion inside the 80-tooth ring. The two marked shafts S are rigidly joined. Each view uses its own scale.", 226, <>
    {circle(48,104,24,wash)}{circle(126,104,54,paper)}
    {circle(48,104,4)}{hub(126,104,10)}
    {label(48,64,'24')}{label(126,38,'54')}{label(125,137,'S',red)}
    {circle(312,104,85,wash)}{circle(312,104,76,paper)}{circle(255,104,19,wash)}
    {hub(255,104,8)}{circle(312,104,4)}{label(255,142,'S',red)}
    {label(267,73,'20')}{label(321,53,'80')}{label(317,142,'+160 rpm',motion)}
    {label(210,212,'S marks the common shaft',red)}
  </>),
} satisfies Record<number,Drawing>
