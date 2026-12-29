import {drawing,circle,label,path,rect,gray,ink,inside,paper,type Figures} from '../Ink'

export default {
  'example-3':drawing("Crossed encoder trials",
    "The four endpoint readings with bounded errors of ±2 μm are shown against a common scale. With encoder X, indexers A and B read 42 and 18 μm. With Y they read 37 and 31 μm. Each segment spans the full error interval.",231,<>
    {path('M81 33V166H374',1.3)}
    {[10,20,30,40,50].map(t=><g key={t}>
      {path(`M${81+(t-10)*7} 33V166`,1,gray,'none','3 4')}
      {label(81+(t-10)*7,185,String(t))}
    </g>)}
    {[[42,18],[37,31]].map(([a,b],i)=><g key={a}>
      {label(12,71+i*64,i?'Y':'X',ink,'start')}
      {[a,b].map((v,j)=><g key={j} transform={`translate(${81+(v-10)*7} ${66+i*64})`}>
        {path('M-14 -6V6 M-14 0H14 M14 -6V6',1.7,inside)}
        {j?rect(-3.5,-3.5,7,7,paper,inside):circle(0,0,4,inside,inside)}
        {label(0,-11,j?'B':'A',inside)}
      </g>)}
    </g>)}
    {label(32,27,'Encoder',gray,'start',14)}
    {label(224,215,'Signed endpoint error, μm')}
  </>),
} satisfies Figures
