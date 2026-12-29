import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, hub, type Figures} from '../Ink'

export default {
  'example-2': drawing("Normal preload at a friction wheel",
    "The wheel radius is 50 mm. The shaft supplies 5 N·m at steady speed. A mechanism loads the wheel against a second surface with up to 350 N normal force. The available friction coefficient is 0.25.", 224, <>
    {circle(182,114,73,wash,ink,1.65)}{hub(182,114,16)}
    {path('M46 187H373 M46 195H373',2.1)}
    {arrow(182,12,182,93,red)}
    {label(200,28,'350 N max',red,'start')}
    {arrow(182,114,130.38,62.38,gray,true,1.5)}
    {path('M130 62L115 45H39',1,gray)}
    {label(82,33,'R 50 mm')}
    {path('M195 113L266 92H328',1.2,gray)}
    {label(329,80,'5 N·m')}
    {label(327,175,'μ = 0.25')}
    {circle(182,187,3,red,red)}
  </>),
  'example-3': drawing("Two translating nuts on one shaft",
    "The left nut B moves right by 5 mm per turn. The right nut A moves right by 6 mm per turn of the same shaft. A 1000 N tension pulls both nuts toward each other. Neither nut can rotate.", 198, <>
    {rect(23,99,373,24,wash,ink)}
    {Array.from({length:13},(_,j)=><g key={j}>{path('M'+(33+j*12)+' 99l-9 24',1,gray)}</g>)}
    {Array.from({length:11},(_,j)=><g key={j}>{path('M'+(251+j*14.4)+' 99l-9 24',1,gray)}</g>)}
    {axis(18,111,402,111)}
    {[102,317].map(x=><g key={x}>{rect(x-24,72,48,78,paper,ink,4)}</g>)}
    {label(102,118,'B')}{label(317,118,'A')}
    {arrow(126,83,189,83,red)}{arrow(293,83,230,83,red)}
    {label(210,70,'1000 N',red)}
    {arrow(75,45,135,45,motion)}{arrow(285,45,357,45,motion)}
    {label(100,28,'5 mm/turn',motion)}{label(317,28,'6 mm/turn',motion)}
    {label(195,178,'Same thread hand')}{label(370,178,'NTS',gray)}
  </>),
} satisfies Figures
