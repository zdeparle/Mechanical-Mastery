import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, axis, span, type Drawing} from '../../Ink'

export default {
  3:drawing("Reported causes of maintenance calls",
    "The four causes are listed in the assigned order. Each observed count below a cause is paired with its prespecified probability. There are 200 calls overall. No fitted counts are shown.", 187, <>
    {label(57,37,'Cause')}{label(57,82,'Model')}{label(57,127,'Count')}
    {[139,210,281,352].map((x,i)=><g key={i}>{rect(x-32,13,64,127,paper,gray)}{label(x,38,String(i+1))}{label(x,82,['0.50','0.30','0.15','0.05'][i],inside)}{label(x,126,['94','54','32','20'][i])}</g>)}
    {label(223,170,'200 calls',gray)}
  </>),
  5:drawing("Training center and new test",
    "The training centroid is at 6 km and 14 μm. A new reading of 17.2 μm occurs at 9 km. The vertical scale is cropped. The fit and residual are not plotted.", 202, <>
    {path('M73 20V147H394',1.3)}
    {path('M73 108H239V147 M73 44H322V147',1,gray,'none','5 4')}
    {circle(239,108,4,ink)}{rect(317,39,10,10,paper,inside)}
    {label(42,114,'14')}{label(42,50,'17.2')}{label(239,171,'6')}{label(322,171,'9')}
    {label(138,93,'Center')}{label(296,29,'New test',inside)}
    {label(41,24,'μm')}{label(223,192,'Distance (km)',gray)}
  </>),
  6:drawing("Five labeled sockets",
    "A through E are distinct socket identifiers. For the event of interest A and B hold their matching inserts. The diagram leaves all other assignments unspecified.", 168, <>
    {rect(20,46,380,80,wash,ink,5)}
    {[64,137,210,283,356].map((x,i)=><g key={x}>{label(x,31,['A','B','C','D','E'][i])}{circle(x,86,24,paper)}{label(x,92,['A','B','?','?','?'][i],i<2?inside:gray)}</g>)}
    {label(210,153,'Five sockets · inserts inside',gray)}
  </>),
  8:drawing("Three formulation groups",
    "Five independent runs contribute to each of the three means of 60, 64 and 68 °C. The symbols count runs and contain no information about individual temperatures. The within-group sum is pooled across all three.", 191, <>
    {label(69,29,'Group')}{label(210,29,'Five runs')}{label(344,29,'Mean')}
    {[62,99,136].map((y,i)=><g key={i}>{label(69,y+6,String(i+1))}{[146,178,210,242,274].map(x=><g key={x}>{circle(x,y,6,paper,inside,1.7)}</g>)}{label(344,y+6,['60 °C','64 °C','68 °C'][i])}</g>)}
    {label(210,178,'Within-group sum 96 K²',gray)}
  </>),
  11:drawing("Two rejection regions for a depth",
    "The normal density is centered at 18.0 mm. Its standard deviation is 0.40 mm. Dashed limits at 17.20 and 18.60 mm separate the two rejected tails from the acceptance interval. No areas are labeled.", 225, <>
    {[-1,1].map(side=>{const start=side<0?-2:1.5;return <g key={side}>{path('M'+(210+48*start)+' 160'+Array.from({length:101},(_,i)=>{const z=start+(side*3.7-start)*i/100;return 'L'+(210+48*z)+' '+(160-121*Math.exp(-z*z/2))}).join('')+'V160Z',1,inside,wash)}</g>})}
    {path('M20 160H400',1.4)}
    {path(Array.from({length:301},(_,i)=>{const z=-3.7+7.4*i/300;return (i?'L':'M')+(210+48*z)+' '+(160-121*Math.exp(-z*z/2))}).join(''),2)}
    {path('M114 68V160 M282 68V160',1.6,inside,'none','5 4')}{axis(210,40,210,160)}
    {label(210,25,'SD 0.40 mm')}{label(114,184,'17.20',inside)}{label(210,184,'18.0')}{label(282,184,'18.60',inside)}
    {label(210,213,'Depth (mm)',gray)}{label(70,98,'Reject',inside)}{label(333,98,'Reject',inside)}
  </>),
  12:drawing("Pairing the two cycle times",
    "On a single fixture the first and second observations have standard deviations of 3 and 4 s. Their correlation is 0.75. Each fixture is independent of the rest. No variance of a difference is shown.", 174, <>
    {rect(22,20,376,128,paper,gray,6)}
    {label(210,47,'One fixture')}{rect(41,65,99,60,wash)}{rect(280,65,99,60,wash)}
    {label(91,88,'First')}{label(91,112,'SD 3 s')}{label(329,88,'Second')}{label(329,112,'SD 4 s')}
    {path('M140 97H280',1.7,inside,'none','4 3')}{label(210,86,'ρ = 0.75',inside)}
  </>),
  17:drawing("Position of a reported force interval",
    "The reported interval is centered on the measured sample mean with allowable half-width 0.75 N. A separate line shows the fixed calibration bound of 0.15 N in either direction. No sampling component is shown.", 211, <>
    {path('M41 62H379 M41 54V70 M379 54V70',2)}
    {circle(210,62,4,ink)}{span(210,379,31,49,'0.75 N')}
    {label(210,91,'Sample mean')}{label(105,37,'Total limit')}
    {path('M176.2 148H243.8 M176.2 140V156 M243.8 140V156',2,inside)}{circle(210,148,4,inside,inside)}
    {label(209,129,'Offset bound ±0.15 N',inside)}{label(210,184,'Same force scale',gray)}
  </>),
  18:drawing("Two fits on the same observations",
    "The reduced fit uses three coefficients and has residual sum of squares 86. The full fit contains these three plus two more and has residual sum of squares 50. Both counts include the intercept.", 188, <>
    {label(209,26,'30 observations in both fits')}
    {[69,127].map((y,i)=><g key={y}>{label(60,y+6,i?'Full':'Reduced')}{Array.from({length:i?5:3},(_,j)=><g key={j}>{rect(127+28*j,y-10,20,20,j>2?wash:paper,j>2?inside:ink)}</g>)}{label(338,y+6,i?'RSS 50':'RSS 86')}</g>)}
    {label(210,174,'One square per coefficient',gray)}
  </>),
  19:drawing("Four specimens from each lot",
    "Ten separate lot columns each contain four specimen markers. The between-lot mean square is 0.82 mm² and the within-lot mean square is 0.10 mm². Symbols denote specimens only.", 201, <>
    {Array.from({length:10},(_,i)=><g key={i}>{rect(24+38*i,45,29,83,wash)}{[57,76,95,114].map(y=><g key={y}>{circle(38.5+38*i,y,3,paper,inside)}</g>)}</g>)}
    {label(210,29,'Ten lots · Four specimens per lot')}
    {label(210,157,'Between lots 0.82 mm²',inside)}{label(210,181,'Within lots 0.10 mm²')}
  </>),
} satisfies Record<number,Drawing>
