import {drawing,circle,label,path,span,gray,ink,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing("Continuous command and update instants",
    "A linear command starts at zero and reaches 1.00 mm at 12 ms. Scheduled evaluations are marked below every 5 ms. No held values or final presentation time are given.",240,<>
    {path('M67 26V146H389 M67 180H389',1.35,gray)}
    {path('M67 146L307 40H382',2.15,inside)}
    {path('M67 40H307V148',1,gray,'none','5 4')}
    {label(54,45,'1.00',inside,'end')}
    {label(34,24,'mm',gray)}
    {label(306,167,'12',inside)}
    {label(23,185,'Eval',gray,'start',14)}
    {[0,5,10,15].map(t=><g key={t}>
     {circle(67+t*20,180,4,ink,ink)}
     {label(67+t*20,206,String(t))}
    </g>)}
    {label(222,229,'Time, ms',gray,'middle',15)}
  </>),
  'example-3':drawing("The smooth reference at sample times",
    "The continuous cubic reference moves 40 mm in 200 ms. Six sample instants occur at 40 ms spacing on the reference. The held trace and all gap values are omitted.",234,<>
    {path('M57 21V168H398',1.3,gray)}
    {path('M57 168C167 168 277 32 387 32',2.35,inside)}
    {[0,1,2,3,4,5].map(i=>{
     const u=i/5,x=57+66*i,y=168-136*(3*u*u-2*u**3)
     return <g key={i}>
       {path(`M${x} ${y}V174`,1,gray,'none','4 4')}
       {circle(x,y,4,inside,inside)}
       {label(x,196,String(i*40))}
     </g>
    })}
    {label(39,37,'40',inside,'end')}
    {label(39,173,'0',gray,'end')}
    {label(94,23,'mm',gray)}
    {label(220,222,'Time, ms',gray)}
  </>),
  'problem-4':drawing("Age on arrival and during a hold",
    "The command sample already has 0.10 ms age when the hold begins. The hold lasts another 0.40 ms. The final marker shows the next update.",172,<>
    {path('M36 86H381',1.55)}
    {span(45,111,43,77,'0.10 ms')}
    {span(111,375,43,77,'0.40 ms')}
    {[45,111,375].map((x,i)=><g key={i}>
     {circle(x,86,4,ink,ink)}
     {label(x,113,['Read','Hold','Update'][i],ink,'middle',15)}
    </g>)}
    {label(215,152,'Speed bound 150 mm/s',gray)}
  </>),
} satisfies Figures
