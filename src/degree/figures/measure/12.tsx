import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-2': drawing("Every operator measures each part",
    "Three operator columns cross five part rows. Every cell contains two distinct dots for the two repeat readings on that operator and part combination. The dots indicate counts only. They have no numerical scale.", 262, <>
    {label(241,25,'Operator')}
    {['A','B','C'].map((op,i)=><g key={op}>
     {label(141+100*i,51,op)}
    </g>)}
    {label(45,50,'Part')}
    {[1,2,3,4,5].map(n=><g key={n} transform={'translate(0 '+(30+n*33)+')'}>
     {label(46,22,String(n))}
     {[91,191,291].map(x=><g key={x}>
      {rect(x,0,100,33,n%2===1?wash:paper,gray)}
      {circle(x+40,16.5,4,ink,ink)}{circle(x+60,16.5,4,red,red)}
     </g>)}
    </g>)}
  </>),
  'assignment': drawing("Repeated readings within a part",
    "Two operators measure each of three parts twice. A and B give 4, 6 and 14, 16 μm on part 1, then 26, 28 and 32, 34 μm on part 2, then 48, 50 and 50, 52 μm on part 3. Filled circles identify A. Open circles identify B.", 262, <>
    {circle(115,27,4,ink,ink)}{label(160,33,'A')}
    {circle(248,27,4,paper,red,2)}{label(293,33,'B',red)}
    {[0,10,20,30,40,50].map(u=><g key={u}>
     {path('M'+(85+5.7*u)+' 48V195',1,gray,'none','4 4')}
     {label(85+5.7*u,218,String(u))}
    </g>)}
    {[[4,6,14,16],[26,28,32,34],[48,50,50,52]].map((group,i)=><g key={i} transform={'translate(0 '+(72+49*i)+')'}>
     {label(42,6,'Part '+(i+1))}
     {group.map((v,j)=><g key={j}>{circle(85+5.7*v,j<2?-7:7,4,j<2?ink:paper,j<2?ink:red,j<2?1.5:2)}</g>)}
    </g>)}
    {path('M85 195H395',1.5)}
    {label(235,245,'Deviation in μm',gray)}
  </>),
} satisfies Figures
