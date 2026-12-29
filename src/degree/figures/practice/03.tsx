import {drawing,arrow,label,path,gray,ink,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing("Four payments shifted one year earlier",
    "The upper row places each USD 500 payment at a year-end, starting at year 1 and ending at year 4. The lower row begins at time zero and ends at year 3. Dates align vertically.",254,<>
    {[48,155].map((y,j)=><g key={j}>
     {path(`M60 ${y}H398`,1.45)}
     {label(218,y-16,j?'Paid in advance':'Paid at year-end')}
     {[0,1,2,3,4].map(i=><g key={i}>
      {path(`M${71+78*i} ${y-5}v9`,1,gray)}
      {label(71+78*i,y+62,String(i))}
      {(j?i<4:i>0)&&arrow(71+78*i,y,71+78*i,y+36,inside)}
     </g>)}
     {label(35,y+62,'Yr',gray)}
    </g>)}
    {label(211,242,'Each arrow is a USD 500 payment',gray,'middle',14)}
  </>),
  'example-2':drawing("Delayed service payments",
    "No payment occurs in years zero through two. The service bills of USD 1000 each fall at years three, four and five. The question asks for equivalent cost at time zero.",173,<>
    {path('M28 55H395',1.5)}
    {[0,1,2,3,4,5].map(v=><g key={v}>
      {path(`M${43+66*v} 48v13`,1,gray)}
      {label(43+66*v,36,String(v))}
      {v>2&&arrow(43+66*v,55,43+66*v,109,inside)}
    </g>)}
    {label(308,136,'USD 1000 each',inside)}
    {label(43,85,'Today',gray)}{label(104,157,'Elapsed years',gray)}
  </>),
  'problem-3':drawing("An initial purchase and four annual savings",
    "An initial USD 5000 payment points down at time zero. Four USD 1800 savings point up at years one through four. They share one scale. The drawing includes no separate resale proceeds.",249,<>
    {path('M30 99H400',1.5)}
    {[0,1,2,3,4].map(i=><g key={i}>
     {path(`M${55+80*i} 94v10`,1,gray)}
     {label(55+80*i,i?126:84,String(i))}
     {i>0&&arrow(55+80*i,99,55+80*i,59.4,inside)}
    </g>)}
    {arrow(55,99,55,209,ink)}
    {label(76,203,'USD 5000',ink,'start')}{label(248,34,'USD 1800 each',inside)}
    {label(246,159,'Elapsed years',gray)}
    {label(231,236,'Receipts up · payments down',gray,'middle',15)}
  </>),
} satisfies Figures
