import {motion,arrow,drawing,label,path,rect,circle,span,axis,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export const model={edition:'3347c5eb8191', ...drawing('Three taps on one potential profile',
  'Probes L, C and R lie on the x-axis at −a, 0 and +b respectively. The left and right spacings can differ. All three probes share one voltage reference. Their heights here carry no voltage information.',200,<>
  {arrow(21,111,401,111,ink,true,1.3)}
  {[52,172,358].map((x,i)=><g key={x}>
    {rect(x-20,15,40,31,wash,ink,3)}
    {label(x,36,['L','C','R'][i])}
    {path(`M${x} 46v31m-6 0h12l-6 34Z`,1.4,ink,paper)}
    {circle(x,111,3.5,red)}
    {label(x+16,136,['−a','0','+b'][i])}
  </g>)}
  {span(52,172,173,119,'a')}{span(172,358,173,119,'b')}
  {label(400,134,'x')}
</>)}

export default {
  assignment:drawing('A radial trip between equipotentials',
    'A 12 V conducting core of radius 2 mm is surrounded by a wall at radius 8 mm held at zero volts. The marked starting point for the negative charge is at radius 4 mm. The dashed segment marks the proposed trip, not an electric field direction.',231,<>
    {circle(144,114,97,wash,ink)}{circle(144,114,92,paper,ink,1.8)}
    {circle(144,114,23,wash,ink,1.8)}
    {circle(144,114,3,ink)}
    {path('M190 114H236',2,motion,'none','6 4')}
    {circle(190,114,6,paper,red,2)}
    {label(192,98,'−2 nC',red)}
    {path('M167 125L266 167H283',1.2)}{label(292,172,'12 V core',ink,'start')}
    {path('M232 77L268 53H284',1.2)}{label(292,59,'0 V wall',ink,'start')}
    {span(144,190,160,124,'4 mm')}
    {label(144,72,'gap',gray)}
  </>),
  'example-2':drawing('Points in the central plane',
    'Edge view of the plane x = 0. Two point charges of equal magnitude and opposite sign lie at equal distances on either side. A sample point P lies in the plane and away from the x-axis. The dashed segments are position lines.',269,<>
    {rect(204,32,12,184,wash,'none')}
    {axis(26,162,392,162)}
    {path('M210 32V213',2,inside)}
    {path('M87 162L210 61L333 162',1,gray,'none','5 4')}
    {circle(87,162,13,paper,red,2)}{circle(333,162,13,paper,red,2)}
    {path('M80 162H94M87 155V169M326 162H340',1.8,red)}
    {circle(210,61,4,inside,inside)}
    {label(195,56,'P',inside)}
    {label(65,135,'+Q',red)}{label(355,135,'−Q',red)}
    {label(394,151,'x',gray)}{label(210,22,'x = 0',inside)}
    {span(87,210,242,192,'a')}{span(210,333,242,192,'a')}
  </>),
  'problem-3':drawing('Two known potentials on a line',
    'A straight-line record of potential versus increasing x. At the first point the potential is 2 V and at a point 20 mm to its right it is 8 V. No field vector is shown.',225,<>
    {path('M75 19V164H376',1.5)}
    {path('M75 36H347V164',1,gray,'none','5 4')}
    {path('M75 132L347 36',2.3,inside)}
    {circle(75,132,4,inside,inside)}{circle(347,36,4,inside,inside)}
    {label(59,41,'8 V',ink,'end')}{label(59,137,'2 V',ink,'end')}
    {label(392,169,'x',gray)}
    {span(75,347,209,171,'20 mm')}
  </>)
} satisfies Figures
