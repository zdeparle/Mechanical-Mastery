import {drawing,label,path,rect,paper,ink,wash,inside,type Figures} from '../Ink'

export default {
  assignment:drawing('Three weighings of one filter',
    'Each horizontal bar begins at zero and includes the filter. The empty filter reads 18.00 g, the wet reading is 26.00 g and the dry reading is 24.00 g. A vertical reference shows the empty filter mass. No component masses are marked.',230,<>
    {path('M91 25V193H380',1.5)}
    {['Empty','Wet','Dry'].map((s,i)=><g key={s}>
      {label(73,49+56*i,s,ink,'end')}
      {rect(91,31+56*i,9*[18,26,24][i],25,i===0?paper:wash)}
      {label(101+9*[18,26,24][i],49+56*i,['18.00','26.00','24.00'][i],ink,'start')}
    </g>)}
    {path('M253 25V181',1.4,inside,'none','6 4')}
    {label(92,216,'0')}{label(223,216,'Total mass (g)')}
  </>)
} satisfies Figures
