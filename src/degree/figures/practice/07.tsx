import {drawing,circle,hatch,label,path,rect,gray,ink,inside,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Two sale prices and the same book value",
    "One common horizontal USD scale places sale prices 6000 and 11000 on either side of the USD 8000 book value. The two possible sales are alternatives. Tax effects are left open.",193,<>
    {path('M25 85H395',1.5,gray)}
    {[6000,7000,8000,9000,10000,11000].map((v,i)=><g key={i}>
     {path(`M${55+62*i} 78v14`,1.15,gray)}
     {[0,2,5].includes(i)?label(55+62*i,114,String(v)):null}
    </g>)}
    {[55,365].map(x=><g key={x}>
     {path(`M${x} 85V43`,1,inside)}
     {circle(x,85,5,inside,inside)}
     {label(x,31,'Sale',inside)}
    </g>)}
    {rect(174,80,10,10,ink,ink)}
    {label(179,143,'Book value')}
    {label(211,180,'Amounts in USD',gray)}
  </>),
  'assignment':drawing("Two deduction schedules for the same asset",
    "Deductions by year in thousands of USD are 6, 6, 6 for the first schedule and 12, 6, 3 for the second. The two sets of bars use one scale. They represent deductions, with no sale or working-capital amounts drawn.",240,<>
    {label(213,24,'Deductions in thousands of USD',gray,'middle',15)}
    {path('M32 160H395',1.45)}
    {[12,6,3].map((v,i)=>{
     const x=95+117*i
     return <g key={i}>
       {rect(x-37,112,34,48,wash)}
       {hatch(x+4,160-v*8,34,8*v)}
       {label(x-20,103,'6')}
       {label(x+21,152-v*8,String(v))}
       {label(x,185,'Year '+(i+1))}
     </g>
    })}
    {rect(61,206,25,16,wash)}
    {hatch(234,206,25,16)}
    {label(96,220,'First',ink,'start')}{label(270,220,'Second',ink,'start')}
  </>),
} satisfies Figures
