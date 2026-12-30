import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Actual demand and survey results",
    "Actual low or high demand is equally likely. From either state the survey can report low or high. It names the actual state correctly with probability 0.80 in either case. The diagonal arrows represent forecasts of the wrong demand state.",200,<>
    {label(84,24,'Demand',gray)}{label(331,24,'Survey',gray)}
    {[63,143].map((y,i)=><g key={y}>
      {rect(27,y-19,116,38,wash,ink,3)}
      {label(85,y+5,i?'High 0.5':'Low 0.5')}
      {rect(284,y-19,96,38,paper,ink,3)}
      {label(332,y+5,i?'High':'Low')}
      {arrow(144,y,282,y,inside,true,1.6)}
      {label(212,y-9,'0.80',inside)}
      {arrow(144,i?131:75,282,i?75:131,gray,true,1.3)}
    </g>)}
    {label(212,188,'Conditional survey probabilities',gray,'middle',14)}
  </>),
  6:drawing("Two instrument payment schedules",
    "Plan A charges 7500 USD now. Plan B charges 2000 USD now and 2200 USD after one year, with an unknown payment due at the end of year two. Arrows are schematic.",209,<>
    {[101,231,361].map((x,i)=><g key={x}>
     {label(x,25,['Now','Year 1','Year 2'][i])}
     {path(`M${x} 39V166`,1,gray,'none','4 4')}
    </g>)}
    {[49,122].map((y,i)=><g key={y}>
     {arrow(66,y,402,y,ink,true,1.35)}
     {label(44,y+6,i?'B':'A')}
    </g>)}
    {arrow(101,49,101,82)}
    {label(118,79,'7500',red,'start')}
    {[101,231,361].map((x,i)=><g key={x}>
     {arrow(x,122,x,155)}
     {label(x,176,['2000','2200','?'][i],red)}
    </g>)}
    {label(209,202,'Payments in USD · NTS',gray,'middle',14)}
  </>),
  7:drawing("Two tasks share one specialist",
    "Tasks A and B require one shared specialist in unspecified order. C follows A and D follows B. A two-day review follows both downstream tasks. Horizontal positions carry no elapsed-time scale.",201,<>
    {path('M25 44H127V178H25Z',1.4,inside,'none','5 3')}
    {label(77,25,'One specialist',inside,'middle',14)}
    {[[39,56,'A  3'],[39,128,'B  5'],[178,56,'C  5'],[178,128,'D  1']].map(([x,y,s])=><g key={s}>
      {rect(+x,+y,74,38,wash,ink,3)}{label(+x+37,+y+24,String(s))}
    </g>)}
    {rect(306,86,95,50,wash,ink,4)}
    {label(353,106,'Review',ink)}{label(353,126,'2 days',ink,'middle',14)}
    {arrow(114,75,177,75,ink,true,1.5)}{arrow(114,147,177,147,ink,true,1.5)}
    {arrow(253,75,304,101,ink,true,1.5)}{arrow(253,147,304,121,ink,true,1.5)}
    {label(239,190,'Task times in days',gray,'middle',14)}
  </>),
  12:drawing("Potential sale dates for the machine",
    "The current market value is 12 000 USD. In years one, two and three potential sale values are 9700, 7100 and 5000 USD. Operating costs are 1300, 1600 and 2700 USD. Only the retirement year includes a sale.",178,<>
    {label(210,23,'Current value 12 000 USD')}
    {label(146,61,'Potential sale',inside,'end',15)}
    {label(146,107,'Year end',ink,'end',15)}
    {label(146,152,'Operating cost',red,'end',15)}
    {arrow(164,102,403,102,ink,true,1.25)}
    {[194,280,366].map((x,i)=><g key={i}>
     {path(`M${x} 70V133`,1,gray,'none','4 4')}
     {circle(x,102,3,ink)}
     {label(x+12,95,String(i+1),ink,'start')}
     {label(x,61,['9700','7100','5000'][i],inside)}
     {label(x,152,['1300','1600','2700'][i],red)}
    </g>)}
  </>),
  16:drawing("Review prerequisites under the proposed change",
    "Documentation and validation must both finish before the review. Documentation duration changes from 15 to 10 days. Validation takes five days after prototype delivery on day 7 and fixture release on day 8 or day 13. No earliest dates are calculated.",211,<>
    {rect(20,22,148,56,wash,ink,3)}
    {label(94,44,'Documentation',ink,'middle',15)}{label(94,67,'15 → 10 days',inside,'middle',15)}
    {rect(20,89,148,36,wash,ink,3)}{label(94,112,'Prototype day 7',ink,'middle',14)}
    {rect(20,139,148,36,wash,ink,3)}{label(94,162,'Fixture 8 → 13',inside,'middle',14)}
    {rect(206,108,107,51,wash,ink,3)}
    {label(259,128,'Validation',ink,'middle',15)}{label(259,151,'5 days',ink,'middle',14)}
    {rect(327,51,83,42,wash,ink,3)}{label(368,77,'Review',ink)}
    {arrow(169,107,204,122,ink,true,1.4)}{arrow(169,157,204,144,ink,true,1.4)}
    {path('M168 50H280',1.5)}{arrow(280,50,325,66,ink,true,1.5)}
    {path('M313 133H368',1.5)}{arrow(368,133,368,95,ink,true,1.5)}
    {label(210,201,'Baseline → proposed · days',inside,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
