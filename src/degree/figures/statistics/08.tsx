import {drawing, red, gray, path, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Where the two tests count tails",
    "Two identical standardized normal reference curves. The one-sided rule counts the upper tail. The two-sided rule counts equal tails at both ends. Each rule assigns total probability 0.05 to its rejection region under the null. The sample statistic is omitted.", 264, <>
    {[101,220].map((y,i)=><g key={i}>
     {path('M34 '+y+'H386',1.45)}
     {path('M210 '+(y-76)+'v82',1,gray,'none','4 4')}
     {(i?[-1,1]:[1]).map(s=><g key={s}>
      {path('M'+(210+s*49*(i?1.959964:1.644854))+' '+y+
       Array.from({length:61},(_,k)=>{
        const a=i?1.959964:1.644854
        const z=a+(3.5-a)*k/60
        return 'L'+(210+s*49*z)+' '+(y-71*Math.exp(-z*z/2))
       }).join(' ')+'Z',1,red,red)}
     </g>)}
     {path(Array.from({length:141},(_,k)=>(k?'L':'M')+(38.5+2.45*k)+' '+(y-71*Math.exp(-((k-70)**2)/800))).join(' '),1.65)}
     {label(99,y-65,i?'Two tails':'Upper tail')}
     {label(319,y-65,'α = 0.05',red)}
    </g>)}
    {label(210,250,'Standardized statistic',gray)}
  </>),
} satisfies Figures
