import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  2:drawing("Torque samples over one radian",
    "The five samples are 0, 3.5, 6.0, 7.5 and 8.0 N·m at angular positions from 0 to 1 rad, separated by 0.25 rad. No work estimate is shown.", 225, <>
    {path('M52 21V168H391',1.3)}
    {[0,3.5,6,7.5,8].map((t,i)=><g key={i}>{path('M'+(52+79*i)+' 168v'+(-15*t),1,gray,'none','4 4')}{circle(52+79*i,168-15*t,4,inside,inside)}{label(52+79*i,192,['0','0.25','0.50','0.75','1'][i])}{i>0&&label(52+79*i,154-15*t,['','3.5','6.0','7.5','8.0'][i],inside)}</g>)}
    {label(107,27,'N·m',inside)}{label(210,216,'Angle (rad)')}
  </>),
  7:drawing("Boundary shooting trials",
    "Two trials have terminal values 2.50 at initial slope 0 and 4.75 at slope 1. A dashed line marks the target 3.50. The vertical scale is cropped and no third trial is given.", 192, <>
    {path('M112 19V148H383',1.3)}
    {path('M112 85H379',1.4,inside,'none','5 4')}{path('M112 35H338V148',1,gray,'none','4 5')}
    {circle(112,125,4,ink)}{circle(338,35,4,ink)}
    {label(70,41,'4.75')}{label(70,91,'3.50',inside)}{label(70,131,'2.50')}
    {label(112,172,'0')}{label(338,172,'1')}{label(224,172,'Slope s',gray)}{label(213,73,'Target',inside)}
  </>),
  9:drawing("An isolated two-cell exchange",
    "A single rate q is evaluated from the initial states. The reference arrow takes positive q from cell 1 to cell 2. Capacities C₁ and C₂ are distinct. There are no exterior paths.", 164, <>
    {path('M18 19H402V131H18Z',1.1,gray,'none','5 4')}
    {rect(43,45,99,65,wash)}{rect(278,45,99,65,wash)}
    {label(92,70,'1')}{label(92,96,'C₁')}{label(327,70,'2')}{label(327,96,'C₂')}
    {arrow(142,77,278,77,inside,true)}{label(210,62,'+q',inside)}
    {label(211,155,'Cells inside one boundary',gray)}
  </>),
  11:drawing("One step from a feasible design",
    "The allowed design interval extends from zero to ten. The current z is eight. No gradient vector, proposed point or projection result is shown.", 131, <>
    {path('M26 66H394',1.3)}{path('M45 66H375',3,inside)}
    {circle(45,66,4,inside,inside)}{circle(375,66,4,inside,inside)}{circle(309,66,5,paper,ink,2)}
    {label(45,97,'0')}{label(375,97,'10')}{label(309,41,'z = 8')}{label(194,112,'Feasible z',inside)}
  </>),
  14:drawing("Calibration before the first update",
    "On the two dimensionless axes, the observations are (1, 0.60) and (3, 0.40). Both have the same weight. No model predictions are shown.", 189, <>
    {path('M77 19V143H384',1.3)}
    {path('M77 41H167V143 M77 75H347V143',1,gray,'none','5 4')}
    {circle(167,41,5,inside,inside)}{circle(347,75,5,inside,inside)}
    {label(45,47,'0.60')}{label(45,81,'0.40')}{label(57,148,'0')}
    {label(167,166,'1')}{label(347,166,'3')}{label(387,165,'x')}{label(93,23,'y')}
    {label(246,117,'Equal weights',inside)}
  </>),
  18:drawing("Three grids for the same tip",
    "The span is divided into 8, 16 and 32 uniform intervals in successive solves. Their tip displacements are 2.4000, 2.4600 and 2.4750 mm. All grids are undeformed reference lines.", 192, <>
    {label(42,24,'Count')}{label(333,24,'Tip (mm)',inside)}
    {[8,16,32].map((n,i)=><g key={i} transform={'translate(0 '+(56+50*i)+')'}>{path('M89 0H265',1)}{Array.from({length:n+1},(_,j)=><g key={j}>{path('M'+(89+176*j/n)+' -7v14',1.2)}</g>)}{label(40,6,['8','16','32'][i])}{label(336,6,['2.4000','2.4600','2.4750'][i],inside)}</g>)}
  </>),
  19:drawing("One thermal cell before a step",
    "A 30 J/K cell initially at 45 °C receives a 20 W heater input. Fixed reservoirs at 20 and 80 °C are connected by 2 and 4 W/K respectively. No new temperature is marked.", 182, <>
    {rect(158,73,104,71,wash)}{label(210,100,'45 °C')}{label(210,125,'30 J/K')}
    {arrow(210,17,210,73)}{label(252,36,'20 W',red)}
    {path('M36 109H158M262 109H384',1.7)}{circle(36,109,4,ink)}{circle(384,109,4,ink)}
    {label(99,92,'2 W/K')}{label(316,92,'4 W/K')}{label(46,140,'20 °C')}{label(371,140,'80 °C')}
  </>),
} satisfies Record<number,Drawing>
