import {drawing, ink, paper, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'problem-1': drawing("Matched cycle times before and after",
    "For the four matched pairs, old and new cycle times in seconds are (12, 11), (16, 14), (9, 9) and (20, 17). Filled circles denote the first measurement and open circles the second. A ring around a dot indicates equal values.", 222, <>
    {circle(85,23,4,ink,ink)}{label(119,29,'Old')}
    {circle(246,23,5.5,paper,red,1.8)}{label(282,29,'New',red)}
    {[[12,11],[16,14],[9,9],[20,17]].map(([a,b],i)=><g key={i} transform={'translate(0 '+(57+30*i)+')'}>
     {label(47,5,'Pair '+(i+1))}
     {path('M'+(104+23*(a-8))+' 0H'+(104+23*(b-8)),1.55,gray)}
     {circle(104+23*(b-8),0,6.5,paper,red,1.85)}
     {circle(104+23*(a-8),0,3.6,ink,ink)}
    </g>)}
    {path('M104 167H380',1.35)}
    {[8,10,12,14,16,18,20].map(t=><g key={t}>
     {path('M'+(104+23*(t-8))+' 167v5',1.1)}
     {label(104+23*(t-8),190,String(t))}
    </g>)}
    {label(229,214,'Cycle time in s',gray)}
  </>),
  'assignment': drawing("One signed reduction per machine",
    "Old time minus new time is 2, 1, 0, 3, 2, 4, 1 and 3 seconds on eight machines. The vertical reference at 1 s marks the threshold that the lower endpoint of the interval for the mean must exceed.", 180, <>
    {path('M32 108H390',1.4)}
    {path('M130 35V117',1.75,red,'none','5 4')}
    {label(130,25,'Threshold for mean',red)}
    {[1,2,2,2,1].map((n,i)=><g key={i}>
     {circle(50+80*i,89,4.7,ink,ink)}
     {n===2&&circle(50+80*i,70,4.7,ink,ink)}
     {label(50+80*i,135,String(i))}
    </g>)}
    {label(210,162,'Old minus new in seconds',gray)}
  </>),
} satisfies Figures
