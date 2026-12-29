import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,type Figures} from '../Ink'

export default {
  'example-3':drawing("Three changes from the same base year",
    "Annual use rises from 1000 inserts by 5%. The quoted unit price rises from USD 2 by 4%. A separate 2% change applies to the general price index. No future cost has been calculated.",239,<>
    {path('M16 159H402',1,gray,'none','4 4')}
    {label(191,24,'Today',gray)}{label(336,24,'Year 1',gray)}
    {[65,129,193].map((y,i)=><g key={i}>
      {label(18,y+5,['Inserts','USD each','Index'][i],ink,'start',15)}
      {rect(151,y-19,80,38)}
      {label(191,y+5,['1000','2','Base'][i])}
      {arrow(231,y,284,y,ink,true,1.5)}
      {rect(284,y-19,105,38,paper,inside)}
      {label(336,y+5,['+5%','+4%','+2%'][i],inside)}
    </g>)}
  </>),
  'assignment':drawing("Quoted escalators and the payment dates",
    "The quoted USD 12,000 is a current service price. A and B each require four annual payments, the first at year 1. A escalates from today by 5.5% a year, B by 2.5%. B alone has an additional USD 3200 fee at time zero.",242,<>
    {label(211,23,'Today’s service price · USD 12000')}
    {[77,144].map((y,i)=><g key={i}>
     {label(16,y+5,i?'B':'A',ink,'start')}
     {path(`M58 ${y}H394`,1.5,gray)}
     {label(233,y-15,i?'2.5% per year':'5.5% per year',inside)}
     {[1,2,3,4].map(n=><g key={n}>
      {circle(69+n*75,y,5,paper,inside,2)}
     </g>)}
    </g>)}
    {rect(64,139,10,10,ink,ink)}
    {label(68,129,'Fee',gray)}{label(69,167,'3200')}
    {[0,1,2,3,4].map(n=><g key={n}>{label(69+n*75,193,String(n))}</g>)}
    {circle(68,219,5,paper,inside,2)}
    {label(85,224,'Annual payment · years',gray,'start',15)}
  </>),
} satisfies Figures
