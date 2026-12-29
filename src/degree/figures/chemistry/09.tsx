import {drawing,label,path,circle,ink,gray,inside,type Figures} from '../Ink'

export default {
  assignment:drawing('Four samples at 300 K',
    'Concentration in mmol/L is plotted against time in minutes. At 0, 10, 20 and 30 min the values are 100, 80, 64 and 51.2. The axes are linear. No fit or extrapolation is shown.',298,<>
    {path('M76 24V235H388',1.5)}
    {[100,80,64,51.2].map((c,i)=>{
      const x=76+96*i,y=235-1.88*c
      return <g key={i}>
        {i>0&&path('M76 '+y+'H'+x+'V235',1,gray,'none','5 4')}
        {circle(x,y,4,inside,inside)}
        {label(59,y+5,String(c),ink,'end')}
        {label(x,257,String(10*i))}
      </g>
    })}
    {label(58,240,'0')}{label(114,21,'mmol/L')}
    {label(221,286,'Time (min)')}
  </>)
} satisfies Figures
