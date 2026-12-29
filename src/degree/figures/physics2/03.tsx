import {drawing,label,path,rect,circle,span,axis,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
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
