import {drawing,label,path,circle,span,axis,arrow,hatch,paper,gray,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('The string just before release',
    'The initial displacement is a triangular bump of height 6 mm centered at x = 0 and extending from −1 to 1 m. At x = 2 m a separate marker identifies the observation station. Initial velocity vanishes and the vertical scale is enlarged.',262,<>
    {path('M26 169H394M166 29V176',1.1,gray)}
    {path('M26 169H86L166 49L246 169H394',2.6,inside)}
    {path('M166 49H65M326 169V72',1.1,gray,'none','4 5')}
    {circle(326,169,4,paper,red)}
    {label(65,38,'6 mm',inside)}
    {label(326,56,'Read here',red)}
    {label(86,194,'−1')}{label(166,194,'0')}{label(246,194,'1')}{label(326,194,'2')}
    {label(382,194,'x (m)')}
    {label(212,235,'Vertical scale enlarged',gray,'middle',15)}
  </>),
  'example-2':drawing('The string starts flat but moving',
    'A straight string has positive initial transverse velocity of 0.2 m/s strictly between x = −1 m and x = +1 m. The endpoint speeds and all other speeds are zero. Motion arrows are drawn at selected interior points, including the observation station at x = 0.',221,<>
    {path('M26 133H394',2.7)}
    {path('M110 120V148M310 120V148',1.2,gray)}
    {[130,170,210,250,290].map(x=><g key={x}>{arrow(x,130,x,53,motion)}</g>)}
    {circle(110,133,3.6)}{circle(310,133,3.6)}{circle(210,133,4,paper,red)}
    {label(210,35,'0.2 m/s',motion)}
    {label(110,170,'−1')}{label(210,170,'0',red)}{label(310,170,'1')}{label(373,170,'x (m)')}
    {label(210,203,'Initial velocity',gray)}
  </>),
  'example-3':drawing('Velocity on a straight string',
    'An initially flat string is held at both ends 2 m apart. Upward initial velocity varies as a single half sine wave and is largest at the midpoint at 0.3 m/s. Arrow length encodes initial speed. No displacement curve is shown.',227,<>
    {hatch(29,90,14,75)}{hatch(377,90,14,75)}
    {path('M43 128H377',2.5)}
    {Array.from({length:7},(_,j)=>{
      const x=43+(j+1)*334/8
      return <g key={j}>{arrow(x,127,x,127-83*Math.sin((j+1)*Math.PI/8),motion)}</g>
    })}
    {label(210,27,'0.3 m/s',motion)}{span(43,377,194,163,'2 m')}
  </>),
  assignment:drawing('Two probes at the release instant',
    'The 1.5 m cable is fixed at both ends and released from rest. The initial profile is the prescribed sum of first and second sine components. The probe locations L/4 and L/2 are marked along the baseline. Vertical displacement is enlarged.',265,<>
    {hatch(36,107,14,68)}{hatch(370,107,14,68)}
    {axis(50,142,370,142)}
    {path(Array.from({length:161},(_,j)=>{
      const p=j*Math.PI/160
      return (j?'L':'M')+(50+2*j)+' '+(142-18*(4*Math.sin(p)+2*Math.sin(2*p))).toFixed(3)
    }).join(''),2.4,inside)}
    {path('M130 23V145M210 23V145',1,gray,'none','4 5')}
    {circle(130,142,4,paper,red)}{circle(210,142,4,paper,red)}
    {label(130,167,'L/4',red)}{label(210,167,'L/2',red)}
    {span(50,370,206,179,'1.5 m')}
    {label(210,242,'Vertical scale enlarged',gray,'middle',15)}
  </>)
} satisfies Figures
