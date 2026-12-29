import {drawing,label,path,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

function arc(q:number,reverse=false){
  return Array.from({length:81},(_,i)=>{
    const t=(reverse?80-i:i)/80
    return 'L'+(106+Math.sqrt(q)*Math.exp(-t)*48).toFixed(3)+' '+(302-Math.sqrt(q)*Math.exp(t)*48).toFixed(3)
  }).join('')
}

export default {
  'example-1':drawing('Four linear bounds',
    'The parallelogram is between x + y = 0 and x + y = 4, and between x − y = 1 and x − y = 3. Both axes use the same scale. Each line with x + y fixed runs up and to the left.',327,<>
    {path('M104 200L188 284L356 116L272 32Z',2,ink,wash)}
    {axis(32,158,395,158)}{axis(62,19,62,300)}
    {label(393,179,'x',gray)}{label(42,27,'y',gray)}
    {label(161,74,'x − y = 1')}{path('M176 86L196 108',1.1)}
    {label(321,253,'x − y = 3')}{path('M299 231L276 196',1.1)}
    {label(344,41,'x + y = 4')}{path('M331 53L311 71',1.1)}
    {label(115,292,'x + y = 0')}{path('M126 269L145 241',1.1)}
    {label(45,182,'O')}
  </>),
  'example-2':drawing('Two rays and two hyperbolas',
    'In the first quadrant a patch runs between the rays y = x and y = e²x. It also lies between xy = 1 and xy = 4. Both coordinate axes use the same scale.',338,<>
    {path('M154 254L202 206'+arc(4)+'L123.658 171.523'+arc(1,true)+'Z',1.85,ink,wash)}
    {path('M106 302L144.977 14M106 302L228 180',1.05,gray,'none','4 4')}
    {arrow(106,302,348,302,gray,true,1.3)}{arrow(106,302,106,20,gray,true,1.3)}
    {label(366,308,'x',gray)}{label(87,28,'y',gray)}
    {label(90,323,'O')}
    {label(232,53,'y = e²x')}{path('M186 50L139.46 54.76',1)}
    {label(261,215,'y = x')}{path('M237 200L220 188',1)}
    {label(268,128,'xy = 4',inside)}{path('M228 123H157.486',1.15,inside)}
    {label(54,247,'xy = 1',inside)}{path('M80 228H137.135',1.15,inside)}
  </>),
  'problem-1':drawing('One square in two coordinate systems',
    'Left, the u,v unit square. Right, the image with x = 2u + 3v and y = 4u − v. A and B identify the same two corners in each view. The two coordinate systems use different scales.',290,<>
    {path('M179 16V259',1,gray)}
    {path('M40 202H136V106H40Z',1.8,ink,wash)}
    {arrow(40,202,161,202,gray,true,1.2)}{arrow(40,202,40,73,gray,true,1.2)}
    {label(158,224,'u',gray)}{label(24,76,'v',gray)}
    {label(136,228,'A',red)}{label(24,112,'B',inside)}
    {path('M225 186L287 62L380 93L318 217Z',1.8,ink,wash)}
    {axis(198,186,400,186)}{axis(225,35,225,239)}
    {label(397,208,'x',gray)}{label(206,41,'y',gray)}
    {label(287,46,'A',red)}{label(318,239,'B',inside)}
    {label(98,39,'Parameters')}{label(327,23,'Image (m)')}
    {label(210,275,'Separate scales',gray)}
  </>)
} satisfies Figures
