import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("A paid study before the equipment choice",
    "An immediate study fee of USD 600 precedes both possible outcomes. Confirmation with probability 0.35 gives an extra USD 2000 of present worth above the existing choice. With no confirmation the existing choice remains available.",234,<>
    {rect(15,79,124,55,wash)}
    {label(77,102,'Study fee')}{label(77,123,'USD 600',ink,'middle',15)}
    {path('M139 106H163V48 M163 106V164',1.6)}
    {circle(163,106,3,ink,ink)}
    {[48,164].map((y,i)=><g key={i}>
      {arrow(163,y,247,y,ink,true,1.6)}
      {rect(247,y-26,155,52,paper)}
      {label(324,y-3,i?'Fallback':'Confirmed',ink,'middle',15)}
      {label(324,y+17,i?'Unchanged':'+ USD 2000',inside,'middle',15)}
    </g>)}
    {label(202,33,'0.35',inside)}
    {label(208,217,'Outcome values before the fee',gray,'middle',15)}
  </>),
  'problem-3':drawing("Savings and recovery on the same date",
    "An initial outlay of USD 4000 is followed by three annual savings of USD 1800. The final year also carries a USD 300 recovery. Two upward arrows are grouped at year three to preserve the separate stated amounts. All arrows use one money scale.",285,<>
    {path('M26 108H399',1.6)}
    {[0,1,2,3].map(i=><g key={i}>
     {path(`M${53+93*i} 104V116`,1.15,gray)}
     {label(53+93*i,i?137:92,'Yr '+i)}
    </g>)}
    {arrow(53,108,53,248,ink)}
    {label(69,241,'4000',ink,'start')}
    {[146,239,332].map(x=><g key={x}>
     {arrow(x,108,x,45,inside)}
     {label(x,30,'1800',inside)}
    </g>)}
    {path('M332 108H368',1.5)}
    <g transform="translate(368 108) scale(.56 .5)">{arrow(0,0,0,-21,inside,false,3.6)}</g>
    {label(368,86,'300',inside)}
    {path('M322 147V155H379V147',1,gray)}
    {label(349,176,'Same date',gray,'middle',15)}
    {label(220,270,'Receipts up · payments down · USD',gray,'middle',14)}
  </>),
} satisfies Figures
