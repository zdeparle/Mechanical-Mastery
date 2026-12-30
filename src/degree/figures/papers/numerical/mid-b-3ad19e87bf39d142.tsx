import {drawing, ink, paper, wash, gray, green, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  1:drawing("Sensitivity to one pressure reading",
    "An upstream pressure of 480 kPa is the input to be perturbed. The downstream reference stays fixed at 475 kPa. The line between stations represents a pressure-drop test, with no geometry specified.", 168, <>
    {path('M31 109H102V82 M112 82V109H296V82 M306 82V109H392 M31 149H392',1.7)}
    {rect(46,29,121,53,paper)}{rect(241,29,121,53,wash)}
    {label(106,49,'Perturb',inside)}{label(106,72,'480 kPa')}
    {label(301,49,'Fixed',gray)}{label(301,72,'475 kPa')}{arrow(156,129,256,129,green,true)}
  </>),
  7:drawing("Knot spacing for the cubic",
    "The knots are (0, 0), (1, 2) and (3, 3). A dashed vertical guide at x = 2 marks the requested ordinate. The intervening curve is unknown.", 218, <>
    {path('M66 18V166H384',1.4)}
    {path('M66 82H161V166 M66 40H351V166',1,gray,'none','4 4')}
    {path('M256 32V166',1.7,inside,'none','5 4')}
    {circle(66,166,4,ink)}{circle(161,82,4,ink)}{circle(351,40,4,ink)}
    {label(40,46,'3')}{label(40,88,'2')}{label(92,26,'y')}
    {label(66,192,'0')}{label(161,192,'1')}{label(256,192,'x = 2',inside)}{label(351,192,'3')}{label(389,192,'x')}
  </>),
  11:drawing("Training and validation observations",
    "Three filled points mark training observations (0, 2), (1, 5) and (2, 5). An open square at (3, 8) is the validation point. No predictions are shown.", 217, <>
    {path('M89 24V161H383',1.3)}
    {path('M89 86H257V161 M89 41H341V161',1,gray,'none','4 4')}
    {circle(89,131,4,ink)}{circle(173,86,4,ink)}{circle(257,86,4,ink)}
    {rect(336,36,10,10,paper,inside)}
    {label(42,47,'8')}{label(42,92,'5')}{label(42,137,'2')}
    {label(89,184,'0')}{label(173,184,'1')}{label(257,184,'2')}{label(341,184,'3')}
    {label(279,31,'Validation',inside)}{label(225,118,'Training')}
  </>),
  12:drawing("Common and local error bounds",
    "At settings 0, 1 and 3 the individual error bounds are 0.012, 0.024 and 0.036 mm. One reference offset applies at all three. The query at 2 has no measured height.", 192, <>
    {rect(38,13,344,34,wash)}{label(210,36,'Shared bound 0.030 mm',inside)}
    {label(210,80,'Local bounds in mm',gray)}
    {label(65,109,'0.012')}{label(159,109,'0.024')}{label(347,109,'0.036')}
    {path('M47 128H377',1.3)}
    {[65,159,253,347].map((x,i)=><g key={x}>{circle(x,128,4,i===2?paper:ink,i===2?inside:ink)}{label(x,153,['0','1','2','3'][i],i===2?inside:ink)}</g>)}
    {label(210,182,'Setting')}
  </>),
} satisfies Record<number,Drawing>
