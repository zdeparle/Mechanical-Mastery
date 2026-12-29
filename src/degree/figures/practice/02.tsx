import {drawing,arrow,circle,label,path,gray,ink,inside,paper,type Figures} from '../Ink'

export default {
  'example-2':drawing("Two six-month periods in one year",
    "Both comparisons span a full year. The first uses an effective annual 10.25% and two equal unknown six-month rates. The second uses a 10.25% nominal annual quote with two compounding periods. Neither half-year rate is evaluated.",217,<>
    {label(211,23,'A · 10.25% effective per year',inside)}
    {[52,148].map((y,i)=><g key={i}>
       {path(`M48 ${y}H372`,1.5,i?ink:inside)}
       {[48,210,372].map(x=><g key={x}>
        {circle(x,y,4,paper,i?ink:inside)}
       </g>)}
       {[129,291].map(x=><g key={x}>{label(x,y+(i?-11:23),i?'Rate B ?':'Rate A ?',i?ink:inside)}</g>)}
    </g>)}
    {[0,6,12].map((m,i)=><g key={m}>
     {label(48+162*i,106,m+' mo',gray)}
    </g>)}
    {label(211,180,'B · 10.25% nominal per year')}
    {label(211,201,'Two compounding periods',gray,'middle',14)}
  </>),
  'assignment':drawing("When the tooling bids require payment",
    "Bid A takes USD 14,500 at quarter zero. Bid B takes USD 3,000 now and USD 12,100 at the end of quarter eight. Arrows point down for payments on a common USD scale. No equivalent costs are shown.",275,<>
    {[39,166].map((y,i)=><g key={i}>
      {label(31,y+5,i?'B':'A')}
      {path(`M58 ${y}H389`,1.5)}
      {Array.from({length:9},(_,j)=><g key={j}>{path(`M${69+38*j} ${y-5}v10`,1.25,gray)}</g>)}
    </g>)}
    {arrow(69,39,69,111.5,ink)}
    {label(86,103,'14500',ink,'start')}
    {arrow(69,166,69,181,ink)}
    {label(86,196,'3000',ink,'start')}
    {arrow(373,166,373,226.5,ink)}
    {label(355,223,'12100',ink,'end')}
    {label(69,23,'Now',gray)}{label(373,23,'Q8',gray)}
    {label(221,143,'Elapsed quarters',gray,'middle',15)}
    {label(209,260,'Payments in USD',gray)}
  </>),
} satisfies Figures
