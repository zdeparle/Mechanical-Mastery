import {drawing, ink, wash, gray, inside, path, rect, label, arrow, hatch, type Drawing} from '../../Ink'

const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')

export default {
  7:drawing("Periodically extended profile",
    "One cosine arch on −2 to 2 repeats every four units. The portion from 0 to 2 is the original profile. Adjacent arches use the same horizontal and vertical scales.", 190, <>
    {arrow(31,133,384,133,gray,true,1.25)}{arrow(207,133,207,17,gray,true,1.25)}
    {path('M51 50H363',1,gray,'none','4 6')}
    {path(curve(t=>{const x=8*t-4;return [207+39*x,133-83*Math.abs(Math.cos(Math.PI*x/4))]}),2.15)}
    {path(curve(t=>[207+78*t,133-83*Math.cos(Math.PI*t/2)]),3.5,inside)}
    {[-4,-2,0,2,4].map(k=><g key={k}>{label(207+39*k,160,String(k).replace('-','−'))}</g>)}{label(185,46,'1')}{label(398,139,'x')}{label(297,26,'Original',inside)}
  </>),
  9:drawing("Insulated rod at the start",
    "The initial temperature distribution along the rod is shown in degrees Celsius from x = 0 to x = 1 m. The left and right faces are insulated. No later curve is shown.", 244, <>
    {arrow(51,177,381,177,gray,true,1.3)}{arrow(51,177,51,17,gray,true,1.3)}
    {[15,20,25,30,35].map(k=><g key={k}>{path('M51 '+(177-6.5*(k-15))+'H354',1,gray,'none','3 6')}{label(29,183-6.5*(k-15),String(k))}</g>)}
    {path(curve(t=>[51+303*t,177-6.5*(25+4*Math.cos(Math.PI*t)+6*Math.cos(2*Math.PI*t)-15)]),2.6,inside)}
    {label(227,28,'T(x, 0) in °C',inside)}
    {rect(51,192,303,10,wash)}{hatch(39,189,12,16)}{hatch(354,189,12,16)}
    {label(51,227,'0')}{label(354,227,'1 m')}{label(396,182,'x')}
  </>),
  10:drawing("Sensor position on the line",
    "The given initial profile is supported between −1 and 1 m. The highlighted interval is a range of positions, with a separate sensor at x = 5 m.", 142, <>
    {arrow(19,73,381,73,gray,true,1.25)}{path('M57 73H147',6,inside)}
    {[-1,0,1,5].map(k=><g key={k}>{path('M'+(102+45*k)+' 65v16',1.35)}{label(102+45*k,105,String(k).replace('-','−'))}</g>)}
    {rect(320,60,14,13,ink)}{label(327,42,'Sensor')}{label(102,42,'Initial support',inside)}{label(394,105,'m',gray)}
  </>),
  12:drawing("Upstream and downstream states",
    "The input exp(−t) reaches the upstream state x. The signal 3x enters the downstream stage for y. Both stages start at zero.", 150, <>
    {arrow(23,69,115,69,inside,true)}{arrow(181,69,260,69,inside,true)}{arrow(326,69,391,69,inside,true)}
    {rect(115,41,66,56,wash,ink,5)}{rect(260,41,66,56,wash,ink,5)}
    {label(67,48,'exp(−t)',inside)}{label(148,75,'x')}{label(293,75,'y')}{label(221,48,'3x',inside)}{label(359,48,'y',inside)}
    {label(148,126,'x(0) = 0')}{label(293,126,'y(0) = 0')}
  </>),
  19:drawing("Boundary data on the member",
    "The left end at x = 0 has prescribed zero slope. The right end at x = 3 has prescribed zero displacement. The straight bar marks the interval only.", 161, <>
    {rect(71,77,278,14,wash)}{path('M71 52V101 M349 52V101',1.35,inside,'none','4 4')}
    {label(71,36,'X′(0) = 0',inside)}{label(349,36,'X(3) = 0',inside)}{label(71,126,'0')}{label(349,126,'3')}
    {arrow(183,120,227,120,gray,true,1.3)}{label(243,126,'x')}
  </>),
  20:drawing("String profiles at release",
    "Initial displacement and velocity are plotted on the same two-meter span, with separate scales in millimeters and millimeters per second. Both profiles vanish at the ends. The station of interest is at x = 1 m.", 288, <>
    {path('M98 101H368 M98 207H368 M98 34V101 M98 146V261',1.3,gray)}
    {path('M233 27V260 M98 44H368 M98 158H368 M98 256H368',1,gray,'none','4 6')}
    {path(curve(t=>[98+270*t,101-57*Math.sin(Math.PI*t)]),2.4,inside)}
    {path(curve(t=>[98+270*t,207-49*Math.sin(3*Math.PI*t)]),2.4,ink)}
    {label(51,50,'6 mm',inside)}{label(76,106,'0')}{label(51,164,'24π')}{label(51,262,'−24π')}{label(51,213,'mm/s')}
    {[0,1,2].map(k=><g key={k}>{label(98+135*k,124,k===2?'2 m':String(k))}</g>)}
    {label(233,21,'Displacement',inside)}{label(233,146,'Velocity')}
  </>),
} satisfies Record<number,Drawing>
