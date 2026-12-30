import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, type Drawing} from '../../Ink'

export default {
  4:drawing("Bisection reporting convention",
    "The initial interval is 12 to 28 mm. In a second view of an unspecified retained interval, the reported point is its center. No particular retained width or number of halvings is implied.", 183, <>
    {path('M50 54H370 M50 43V65 M370 43V65',1.8)}
    {label(210,30,'Initial bracket')}{label(50,83,'12 mm')}{label(370,83,'28 mm')}
    {path('M130 131H290 M130 120V142 M290 120V142',1.6,inside)}
    {circle(210,131,4,inside,inside)}{label(210,115,'Reported point',inside)}
    {label(210,168,'Retained interval · NTS',gray)}
  </>),
  5:drawing("Bracket and proposed point",
    "The valid closed interval starts at 0.2 and ends at 0.8. The Newton proposal is −0.1. The figure is a position axis only and gives no residual magnitudes.", 133, <>
    {path('M23 63H394',1.2)}
    {path('M162 63H366',4,inside)}{circle(162,63,4,inside,inside)}{circle(366,63,4,inside,inside)}
    {circle(60,63,5,paper,ink,2)}{path('M94 56V70',1)}
    {label(60,37,'Proposal')}{label(264,37,'Model interval',inside)}
    {label(57,97,'−0.1')}{label(98,97,'0')}{label(162,97,'0.2')}{label(366,97,'0.8')}
  </>),
  6:drawing("Force observations and supplied weights",
    "The origin is a constraint. Observations at 1, 2 and 3 mm are 9, 22 and 30 N respectively. The weights below each abscissa are 1, 4 and 1. Symbols have equal size.", 246, <>
    {path('M73 20V160H387',1.3)}
    {path('M73 124H167V160 M73 72H261V160 M73 40H355V160',1,gray,'none','5 4')}
    {circle(73,160,5,paper,ink,2)}{circle(167,124,4,inside,inside)}{circle(261,72,4,inside,inside)}{circle(355,40,4,inside,inside)}
    {label(53,45,'30')}{label(53,77,'22')}{label(53,129,'9')}{label(105,31,'N',inside)}
    {label(68,185,'0')}{label(384,185,'mm')}{label(69,224,'Weights',inside)}
    {[167,261,355].map((x,i)=><g key={i}>{label(x,185,['1','2','3'][i])}{label(x,224,['1','4','1'][i],inside)}</g>)}
  </>),
  11:drawing("Initial bracket and sampling rule",
    "The endpoints are 1 mm at −4 N and 5 mm at +36 N. The shaded interval is the middle half of this original bracket. No secant or subsequent measurement is plotted.", 218, <>
    {rect(156,34,144,141,wash,'none')}
    {path('M86 157H389 M84 30V179',1.4)}
    {circle(84,169,5,paper,inside,2)}{circle(372,49,5,paper,inside,2)}
    {label(42,175,'−4 N',inside)}{label(349,30,'+36 N',inside)}{label(121,150,'0 N')}
    {label(84,201,'1 mm')}{label(372,201,'5 mm')}
    {label(228,79,'Middle half')}{path('M156 35V175M300 35V175',1,gray,'none','3 4')}
  </>),
  12:drawing("Three force readings and one query",
    "Forces of 1, 5 and 17 N are recorded at 0, 1 and 3 mm. A dashed vertical guide marks 2 mm, with no curve fitted between the data.", 197, <>
    {path('M60 21V152H384',1.4)}
    {path('M260 21V152',1.4,inside,'none','5 4')}{label(260,106,'?',inside)}
    {circle(60,145,4,ink)}{circle(160,117,4,ink)}{circle(360,33,4,ink)}
    {label(89,137,'1 N')}{label(160,98,'5 N')}{label(314,37,'17 N')}
    {label(60,179,'0')}{label(160,179,'1')}{label(260,179,'2',inside)}{label(360,179,'3')}{label(393,179,'mm')}
  </>),
} satisfies Record<number,Drawing>
