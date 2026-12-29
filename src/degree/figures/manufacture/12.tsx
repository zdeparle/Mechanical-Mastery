import {drawing, ink, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'assignment': drawing("Four fresh subgroups",
    "Individual deviation readings are plotted in micrometres for each subgroup in sequence. The first runs from 9 to 14, the second 10 to 16, the third 15 to 19 and the fourth 5 to 21. The two outer lines are individual specifications, with no control limits drawn.", 275, <>
    {path('M60 39H395 M60 219H395',1.6,red)}
    {path('M60 99H395 M60 159H395',1,gray,'none','5 4')}
    {path('M60 39V219',1.3)}
    {[0,10,20,30].map(u=><g key={u}>
     {label(45,224-6*u,String(u),u===0||u===30?red:ink,'end')}
    </g>)}
    {[[9,12,13,14],[10,12,14,16],[15,16,18,19],[5,11,15,21]].map((group,j)=><g key={j} transform={'translate('+(109+79*j)+' 0)'}>
     {group.map((n,i)=><g key={i}>{circle((i-1.5)*11,219-6*n,3.6,ink,ink)}</g>)}
     {label(0,241,String(j+1))}
    </g>)}
    {label(87,25,'μm')}
    {label(270,25,'Individual limits',red)}
    {label(229,262,'Subgroup',gray)}
  </>),
} satisfies Figures
