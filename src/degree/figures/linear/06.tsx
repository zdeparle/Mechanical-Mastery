import {drawing,label,path,circle,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two ordered bases for one displacement',
    'In the same standard axes, the first pair of basis vectors is (1, 1) and (1, −1). The second pair is (2, 0) and (1, 1). Each panel uses the same unit length. Labels 1 and 2 give order within a pair.',249,<>
    {label(100,27,'First basis')}{label(318,27,'Second basis')}
    {path('M208 15V230',1,gray)}
    {[62,248].map(x=><g key={x}>
      {axis(x-22,132,x+139,132)}{axis(x,44,x,216)}
      {circle(x,132,3,ink,ink)}
    </g>)}
    {arrow(62,132,121,73,inside)}{arrow(62,132,121,191,red,true)}
    {arrow(248,132,366,132,inside)}{arrow(248,132,307,73,red,true)}
    {label(133,65,'1',inside)}{label(139,212,'2',red)}
    {label(376,123,'1',inside)}{label(320,64,'2',red)}
    {label(208,237,'Common standard axes',gray)}
  </>),
  assignment:drawing('Five pressure channels',
    'Arrows go from the subtracted station to the positive station. The first three go from 1 to 2 to 3 to 4. Channel four goes directly from 1 to 4 below. Channel five runs above from 1 to 3. No pressure datum is shown.',262,<>
    {path('M57 142V211H363V165',1.6,inside)}
    {arrow(363,196,363,142,inside,true,1.6)}
    {path('M57 106V48H261V100',1.6,inside)}
    {arrow(261,70,261,106,inside,true,1.6)}
    {[57,159,261,363].map((x,i)=><g key={x}>
      {circle(x,124,17,wash)}
      {label(x,130,String(i+1))}
      {i<3&&<>{arrow(x+18,124,x+84,124,ink,true,1.65)}
        {label(x+51,106,'C'+(i+1))}</>}
    </g>)}
    {label(210,235,'C4',inside)}{label(159,33,'C5',inside)}
    {label(208,179,'Head minus tail',gray)}
  </>)
} satisfies Figures
