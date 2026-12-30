import {drawing,arrow,label,path,gray,ink,inside,red,type Drawing} from '../../Ink'

export default {
  3:drawing("Deferred filter payments",
    "The time line starts at year zero. Equal outflows of 1800 USD occur at the ends of years 3, 4, 5 and 6. The comparison date precedes all four payments.",160,<>
    {arrow(30,59,404,59,ink,true,1.4)}
    {[0,1,2,3,4,5,6].map(i=><g key={i}>
      {path(`M${36+55*i} 52V66`,1.25)}
      {label(36+55*i,43,String(i))}
      {i>=3&&arrow(36+55*i,61,36+55*i,118,red)}
    </g>)}
    {label(36,89,'Now',gray)}{label(281,142,'1800 USD each',red)}
    {label(162,19,'Year',gray,'middle',14)}
  </>),
  4:drawing("Measuring station cash flows",
    "The purchase costs 24 000 USD at time zero. A service payment of 1800 USD falls at each year end through year 4. The final receipt of 4000 USD is at that same fourth year end. Arrow lengths are schematic.",190,<>
    {arrow(31,82,401,82,ink,true,1.45)}
    {[0,1,2,3,4].map(i=><g key={i}>
      {path(`M${52+76*i} 77V88`,1)}
      {label(41+76*i,70,String(i))}
      {arrow(52+76*i,83,52+76*i,i?121:144,red)}
    </g>)}
    {arrow(356,81,356,22,inside)}
    {label(343,28,'Sale 4000',inside,'end')}
    {label(52,164,'24 000',red)}
    {label(241,143,'Service 1800 each',red)}
    {label(219,182,'USD · year ends · NTS',gray,'middle',14)}
  </>),
  10:drawing("Successive rail inspection costs",
    "The first 1200 USD inspection payment falls at the end of year 1. Each of the next three year-end payments increases by exactly 200 USD. No discounted values are shown.",174,<>
    {arrow(24,51,403,51,ink,true,1.5)}
    {[0,1,2,3,4].map(i=><g key={i}>
      {path(`M${35+i*82} 45V58`,1)}
      {label(35+i*82,34,String(i))}
      {i>0&&arrow(35+i*82,52,35+i*82,102+i*10,red)}
    </g>)}
    {label(103,137,'1200 USD',red)}
    {label(272,165,'Step +200 USD',ink)}
    {label(41,85,'Year',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
