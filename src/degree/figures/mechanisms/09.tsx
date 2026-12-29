import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("The pulley lies beyond bearing B",
    "Bearings A and B are at x = 0 and 0.30 m on a level shaft. A pulley at 0.40 m applies 600 N downward. No support reactions are marked.", 207, <>
    {support(52,118)}{support(280,118,true)}
    {rect(32,111,346,14,wash,ink)}
    {rect(343,80,26,76,wash,ink,3)}
    {path('M343 87H369M343 149H369',1.1)}
    {axis(13,118,397,118)}
    {circle(52,118,4,paper,ink)}{circle(280,118,4,paper,ink)}
    {arrow(356,22,356,80,red)}{label(334,41,'600 N',red,'end')}
    {label(35,98,'A')}{label(263,98,'B')}
    {span(52,280,64,105,'0.30 m')}
    {span(52,356,187,156,'0.40 m')}
  </>),
  'example-2': drawing("Three torque stations on one shaft",
    "An input applies +40 N·m at x = 0.10 m. The two gears draw 15 N·m and 25 N·m at x = 0.30 m and x = 0.50 m respectively. Torques are signed about one common shaft axis.", 183, <>
    {rect(33,86,354,15,wash,ink)}
    {[76,210,344].map((x,i)=><g key={x}>
     {rect(x-11,61,22,65,paper,ink,3)}
     {path('M'+(x-11)+' 66h22m-22 55h22',1,gray)}
     {label(x,30,['+40 N·m','−15 N·m','−25 N·m'][i],red)}
     {label(x,154,['0.10 m','0.30 m','0.50 m'][i])}
    </g>)}
    {axis(15,94,406,94)}
    {label(76,52,'Drive',gray)}{label(210,52,'Gear 1',gray)}{label(344,52,'Gear 2',gray)}
  </>),
  'example-3': drawing("Opposing radial loads around a light gear",
    "Between simple bearings 0.40 m apart, the shaft carries 300 N down at 0.10 m and 300 N up at 0.30 m. A 40 mm face is centered at midspan. The undeformed shaft is shown.", 229, <>
    {support(50,114)}{support(370,114,true)}
    {rect(28,106,364,16,wash,ink)}
    {rect(194,76,32,76,wash,ink)}
    {path('M194 82H226M194 146H226',1.3)}
    {axis(16,114,404,114)}
    {arrow(130,33,130,105,red)}{arrow(290,195,290,123,red)}
    {label(130,22,'300 N',red)}{label(290,217,'300 N',red)}
    {span(194,226,50,74,'40 mm')}
    {span(50,130,183,148,'0.10 m')}
    {span(290,370,65,101,'0.10 m')}
    {label(31,167,'A')}{label(370,172,'B')}
    {label(188,213,'Span 0.40 m',gray)}
  </>),
} satisfies Figures
