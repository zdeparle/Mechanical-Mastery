import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, span, type Drawing} from '../../Ink'

export default {
  1:drawing("Raw speed estimates versus spacing",
    "All three estimates include the common positive bias of 0.050 m/s. At spacings h/9, h/3 and h they are 6.060, 6.140 and 6.860 m/s. The vertical axis is cropped. No fit is shown.", 227, <>
    {path('M44 52V166H386',1.3)}
    {path('M80 146V166 M152 136V166 M368 46V166',1,gray,'none','4 4')}
    {circle(80,146,4,inside)}{circle(152,136,4,inside)}{circle(368,46,4,inside)}
    {label(80,125,'6.060')}{label(152,112,'6.140')}{label(322,51,'6.860')}
    {label(44,189,'0')}{label(80,189,'h/9')}{label(152,189,'h/3')}{label(368,189,'h')}
    {label(212,25,'Raw speeds in m/s',inside)}{label(214,215,'Each includes +0.050 m/s',gray)}
  </>),
  3:drawing("Time stamps from the logger",
    "Sample times are 0, 0.10, 0.23, 0.40 and 0.50 s on a linear time scale. Marks indicate sample locations only. No forces are supplied.", 130, <>
    {path('M24 55H396',1.3)}
    {[35,105,196,315,385].map((x,i)=><g key={x}>{circle(x,55,4,inside,inside)}{label(x,83,['0','0.10','0.23','0.40','0.50'][i])}</g>)}
    {label(210,30,'Time (s)')}
  </>),
  5:drawing("One explicit midpoint step",
    "Time starts at 1 and ends at 1.25. The known initial value is 3. The midpoint mark denotes a stage time only. No intermediate state or resulting slope has been evaluated.", 157, <>
    {path('M48 81H370',1.4)}
    {circle(48,81,4,ink)}{circle(209,81,5,paper,inside)}{circle(370,81,5,paper)}
    {label(66,46,'y(1) = 3')}{label(209,46,'Midpoint',inside)}{label(360,46,'End')}
    {label(48,112,'1')}{label(370,112,'1.25')}{label(209,137,'Stage times only',gray)}
  </>),
  8:drawing("Uniform grid at the right boundary",
    "A portion of the uniform grid ends on the boundary at x = 1. The last solid point and its neighbors lie h apart. The open point just outside represents the ghost. No reflection condition is shown.", 185, <>
    {rect(24,58,236,48,wash,'none')}{path('M260 32V143',1.5,inside)}
    {path('M24 82H260 M260 82H387',1.2)}
    {[44,152,260].map(x=><g key={x}>{circle(x,82,4,ink)}</g>)}
    {circle(368,82,5,paper,inside,2)}{label(368,58,'Ghost',inside)}
    {span(152,260,132,92,'h')}{span(260,368,132,92,'h')}
    {label(260,26,'x = 1',inside)}{label(99,45,'Interior')}{label(206,164,'Right end only',gray)}
  </>),
  10:drawing("Local connections for two updates",
    "Cell A has capacity 24 J/K and three links rated 3, 5 and 4 W/K. Cell B has 18 J/K and two links rated 7 and 8 W/K. Open circles denote neighbors. Only local connections are shown.", 232, <>
    {path('M102 112L102 34 M102 112L32 172 M102 112L172 172 M311 112L241 34M311 112L381 172',1.6)}
    {[[102,34],[32,172],[172,172],[241,34],[381,172]].map(([x,y])=><g key={x}>{circle(x,y,7,paper)}</g>)}
    {rect(57,83,90,58,wash)}{rect(266,83,90,58,wash)}
    {label(102,105,'A')}{label(102,129,'24 J/K')}{label(311,105,'B')}{label(311,129,'18 J/K')}
    {label(126,66,'3',inside)}{label(35,142,'5',inside)}{label(170,142,'4',inside)}
    {label(298,61,'7',inside)}{label(342,171,'8',inside)}
    {label(211,210,'Link ratings in W/K',inside)}
  </>),
  14:drawing("One-sided record at its first time",
    "Three equally spaced position readings have independent errors bounded by 0.010 mm each. The requested derivative is at the first time. The symbols mark observation times rather than positions.", 163, <>
    {path('M27 79H394',1.5)}{[65,210,355].map(x=><g key={x}>{circle(x,79,5,x===65?inside:paper)}</g>)}
    {label(80,36,'Estimate here',inside)}{path('M65 44V68',1,inside)}{label(253,59,'Time (s)')}
    {label(65,107,'0')}{label(210,107,'0.020')}{label(355,107,'0.040')}
    {label(210,146,'Each error bounded by 0.010 mm',gray)}
  </>),
  16:drawing("Reference and physical intervals",
    "The upper coordinate spans −1 to 1 with two interior Gauss nodes. The lower coordinate spans −1 to 3 m on a separate scale. Only the paired endpoints are identified.", 195, <>
    {path('M51 69H369M51 139H369',1.5)}{path('M51 45V159M369 45V159',1,gray,'none','5 4')}
    {circle(118.2013,69,4,inside,inside)}{circle(301.7987,69,4,inside,inside)}
    {label(51,35,'−1')}{label(369,35,'1')}{label(210,35,'Nodes ±1/√3',inside)}
    {label(51,178,'−1 m')}{label(369,178,'3 m')}{label(210,167,'Physical interval')}
  </>),
  19:drawing("Two free nodal values",
    "The boundary values are 1 at x = 0 and 0 at x = 1. Interior nodes at one third and two thirds are open. The requested value is at the second interior node. Marker heights are arbitrary.", 155, <>
    {path('M40 69H379',1.5)}
    {circle(54,69,5,ink)}{circle(158,69,5)}{circle(262,69,5,paper,inside,2)}{circle(366,69,5,ink)}
    {label(54,37,'u = 1')}{label(158,37,'?')}{label(262,37,'?',inside)}{label(366,37,'u = 0')}
    {label(54,102,'0')}{label(158,102,'1/3')}{label(262,102,'2/3',inside)}{label(366,102,'1')}{label(210,137,'Node positions x',gray)}
  </>),
} satisfies Record<number,Drawing>
