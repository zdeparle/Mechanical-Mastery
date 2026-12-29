import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,motion,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Load intensity along a two-node bar",
    "The plot of positive axial force per length rises linearly from zero at the left node to 6 N/mm at the right. On the 180 mm bar below, rightward arrows grow in length with position.",247,<>
    {path('M48 124L372 34V124Z',1.4,gray,wash)}
    {path('M48 27V124H391',1.4,gray)}
    {path('M48 124L372 34',2.2,red)}
    {path('M48 34H372 M372 124V165',1,gray,'none','3 5')}
    {label(20,39,'6',red)}{label(24,128,'0')}
    {label(60,23,'Axial load, N/mm',red,'start')}{label(385,144,'x')}
    {rect(48,162,324,27)}
    {[48,372].map(x=><g key={x}>{circle(x,175.5,4,ink,ink)}</g>)}
    {[1,2,3,4].map(n=><g key={n}>{arrow(48+64*n,175.5,48+79*n,175.5,red,false,1.5)}</g>)}
    {span(48,372,230,194,'180 mm')}
  </>),
  'example-3':drawing("Two heated bars at a common cap",
    "Bars A and B run 400 mm from a wall to a single rigid cap. The cap slides horizontally without rotating. Both bars warm by 50 K. There is no external axial force on the cap.",247,<>
    {hatch(30,56,18,174)}
    {[88,178].map((y,i)=><g key={y}>
      {rect(48,y-10,258,20)}
      {label(70,y+5,i?'B':'A')}
      {label(197,y+5,i?'EA = 14.0 MN':'EA = 7.00 MN')}
      {label(172,y+35,i?'12 με/K':'20 με/K',inside)}
    </g>)}
    {rect(306,55,24,156)}{hatch(282,36,77,10)}{hatch(282,220,77,10)}
    {[50.5,215.5].map(y=><g key={y}>{circle(312,y,4)}{circle(324,y,4)}</g>)}
    {span(48,306,28,34,'400 mm')}
    {label(170,149,'Both +50 K',red)}
    {arrow(340,125,403,125,motion,true,1.6)}
    {label(368,112,'+u',motion)}{label(369,164,'Cap')}
  </>),
} satisfies Figures
