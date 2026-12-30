import {drawing,arrow,label,path,rect,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  5:drawing("Incremental flows from an upgrade",
    "Relative to the baseline the purchase costs an additional 10 000 USD at time zero. Savings of 4000 USD and 7700 USD arrive at the ends of years one and two. Residual values are equal.",198,<>
    {arrow(30,92,401,92,ink,true,1.4)}
    {arrow(73,92,73,169,red)}
    {arrow(210,92,210,61.2,inside)}{arrow(347,92,347,32.71,inside)}
    {label(73,189,'10 000',red)}{label(210,49,'4000',inside)}{label(347,23,'7700',inside)}
    {label(73,79,'Now')}{label(210,115,'Year 1')}{label(347,115,'Year 2')}
    {label(313,169,'Increment in USD',gray,'middle',15)}
  </>),
  10:drawing("Replacements across one service contract",
    "The first instrument is acquired now and replaced at the end of year 3 with no sale credit. Each purchase is 9000 USD. The second instrument earns 3000 USD when sold at the end of year 5.",189,<>
    {rect(41,18,201,32,wash)}{rect(242,18,134,32,paper)}
    {label(141,40,'First unit')}{label(309,40,'Second unit')}
    {arrow(30,95,407,95,ink,true,1.4)}
    {Array.from({length:6},(_,i)=><g key={i}>
      {path(`M${41+67*i} 90V100`,1.2)}
      {label(41+67*i-(i===0||i===3?14:0),119,String(i))}
    </g>)}
    {[41,242].map(x=><g key={x}>
      {arrow(x,96,x,151,red)}
      {label(x+4,173,'9000',red)}
    </g>)}
    {arrow(376,94,376,57,inside)}
    {label(362,75,'Sale 3000',inside,'end')}
    {label(330,169,'USD',gray)}
    {label(109,76,'Year',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
