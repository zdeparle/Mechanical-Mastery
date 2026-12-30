import {drawing, ink, paper, wash, gray, green, inside, path, rect, label, arrow, span, type Drawing} from '../../Ink'

export default {
  1:drawing("Route shares and duration summaries",
    "Route A accounts for 70 percent of lifts and route B for the remainder. The lower labels give the population mean and standard deviation of each route. Width represents share of lifts only.", 176, <>
    {rect(33,35,245,37,wash,inside)}{rect(278,35,105,37,paper,inside)}
    {label(155,60,'Route A · 70%')}{label(330,60,'B · Rest')}
    {label(155,100,'Mean 20 s')}{label(330,100,'Mean 30 s')}
    {label(155,125,'SD 2 s')}{label(330,125,'SD 3 s')}
    {label(208,159,'Width shows share of lifts',gray)}
  </>),
  3:drawing("Channel failure by mounting state",
    "A quiet mounting accounts for 94 percent of runs. The two failure probabilities are 0.10 and 0.15 under quiet conditions, 0.40 and 0.50 under vibration. Connections mark channels tested together rather than alternative outcomes.", 201, <>
    {rect(25,31,167,95,wash,ink,4)}{rect(228,31,167,95,paper,ink,4)}
    {label(109,58,'Quiet · 94%')}{label(311,58,'Vibration')}
    {path('M109 70V83H66V97 M109 83H152V97 M311 70V83H268V97 M311 83H354V97',1,inside)}
    {[66,152,268,354].map((x,i)=><g key={i}>{label(x,118,['0.10','0.15','0.40','0.50'][i])}{label(x,153,i%2?'Ch. 2':'Ch. 1',inside)}</g>)}
    {label(210,186,'Conditional failure probabilities',gray)}
  </>),
  4:drawing("Normalized settling delay",
    "The given density is zero at 0 and 1 and rises to a rounded peak at the center. A vertical guide at 0.75 marks the lower boundary of the flagged region to its right.", 227, <>
    {path('M56 24V166H390',1.4)}
    {path('M290 166V76Q329 106 368 166Z',1,inside,wash)}
    {path('M56 166Q212 -74 368 166',2.1)}
    {path('M290 76V43',1,inside,'none','4 4')}
    {label(56,192,'0')}{label(290,192,'0.75',inside)}{label(368,192,'1')}
    {label(102,44,'Density')}{label(204,217,'Delay')}{label(336,35,'Flagged',inside)}
    {path('M345 42V137L329 151',1,inside)}
  </>),
  5:drawing("Two readings on one cycle",
    "Simultaneous errors have standard deviations of 4 and 6 N and a correlation of −0.50. Their respective reading weights are 60 and 40 percent. The combined dispersion is left unknown.", 202, <>
    {rect(32,29,116,49,paper)}{rect(272,29,116,49,paper)}
    {label(90,59,'SD 4 N')}{label(330,59,'SD 6 N')}
    {path('M148 54H272',1.5,inside,'none','5 4')}{label(210,42,'ρ = −0.50',inside)}
    {rect(144,134,132,43,wash)}{label(210,161,'Estimate')}
    {arrow(90,78,164,134,ink,true)}{arrow(330,78,256,134,ink,true)}
    {label(72,119,'60%')}{label(348,119,'40%')}
  </>),
  8:drawing("Twelve tooling inserts",
    "Every symbol is a separate insert. The upper row represents four revised inserts and the two lower rows eight original inserts. Positions in the rack carry no selection weights.", 184, <>
    {Array.from({length:12},(_,i)=><g key={i} transform={'translate('+(192+57*(i%4))+' '+(31+58*Math.floor(i/4))+')'}>{rect(-20,-19,40,38,i<4?wash:paper,i<4?inside:ink,6)}{label(0,6,String(i+1),i<4?inside:ink)}</g>)}
    {label(84,37,'Revised',inside)}{label(84,123,'Original')}{path('M155 70H141V166H155',1,gray)}
  </>),
  9:drawing("An additional operating interval",
    "The component has survived through elapsed time t. The later interval has length u. The requested probability refers to surviving this second interval given the first. Relative durations are schematic.", 140, <>
    {path('M37 75H381',1.3)}{path('M37 75H231',3,green)}
    {span(231,381,44,72,'u')}{path('M37 65V84 M231 65V84 M381 65V84',1)}
    {label(120,52,'Survived',green)}{label(37,105,'0')}{label(231,105,'t')}{label(381,105,'t + u')}{label(157,128,'Hours · NTS',gray)}
  </>),
  10:drawing("Support of the joint density",
    "Positive y lies below x, with x less than 2. Dashed edges are excluded. The vertical reference passes through x = 1.5. No probability or mean is assigned to that line.", 229, <>
    {path('M105 15V183 M273 183H338',1.3)}
    {path('M105 183L273 15V183Z',1.5,green,wash,'5 4')}
    {path('M231 15V183',1.7,inside,'none','6 4')}
    {label(89,26,'y')}{label(354,189,'x')}{label(105,210,'0')}{label(231,210,'1.5',inside)}{label(273,210,'2')}
    {label(159,76,'y = x',green)}
  </>),
} satisfies Record<number,Drawing>
