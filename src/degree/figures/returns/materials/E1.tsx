import {drawing,arrow,axis,circle,hatch,hub,label,path,rect,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Symmetric cable arrangements",
    "The upper ends approach the centerline while the load remains the same. A pin connects the cables to the suspended load in each view.",195,<>
    {[111,309].map((x,i)=><g key={x}>
      {hatch(x-84,10,168,10)}
      {path(i?'M275 20L309 110L343 20':'M39 20L111 83.14L183 20',2)}
      {axis(x,22,x,i?110:83)}
      {circle(x,i?110:83.14,5)}{path(i?'M309 115V126':'M111 88V99',1.8)}
      {rect(x-31,i?126:99,62,30)}{label(x,i?147:120,'load')}
    </g>)}
    {label(112,166,'cables apart')}{label(306,184,'same pin load')}
  </>),
  b:drawing("Horizontal and rising ties at a loaded pin",
    "A tie goes left from the pin. The other rises 5 for 12 to the right. The external force of 720 N points vertically downward.",187,<>
    {hatch(27,81,11,43)}{hatch(360,10,12,35)}
    {path('M38 103H168L360 23',2)}
    {path('M223.2 80H336V33',1.2,gray)}
    {label(281,101,'12')}{label(344,66,'5',ink,'start')}
    {label(89,87,'tie')}{hub(168,103,10)}{label(146,132,'pin',ink,'end')}
    {arrow(168,113,168,175)}{label(184,158,'720 N',red,'start')}
  </>)
} satisfies PairDrawings
