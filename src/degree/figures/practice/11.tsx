import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'problem-3':drawing("Shared furnace time",
    "The two machine-time shares occupy lengths in the ratio 20 minutes for A to 40 minutes for B. They are grouped for accounting. Their order does not specify the firing sequence. The total modeled impact is 36 kg of carbon dioxide equivalent.",175,<>
    {label(210,29,'Whole cycle · 36 kg CO₂-equivalent',gray,'middle',15)}
    {rect(45,57,110,42,wash)}
    {rect(155,57,220,42,paper)}
    {label(100,84,'A')}{label(265,84,'B')}
    {span(45,155,146,107,'20 min')}{span(155,375,146,107,'40 min')}
  </>),
  'assignment':drawing("One reusable crate through a delivery cycle",
    "A crate delivers its load, returns in a shipment of 50 crates over 30 km and is washed. Even the final delivery includes return and washing before retirement. The modeled life is either 16 or 24 deliveries. No per-use burden is allocated.",274,<>
    {rect(32,42,139,53)}
    {rect(257,42,132,53,paper)}
    {label(101,73,'Ready crate')}{label(323,73,'Delivered')}
    {arrow(171,68,257,68,ink,true,1.6)}
    {arrow(325,95,325,166,ink,true,1.6)}
    {label(308,121,'Return 30 km',ink,'end',15)}
    {label(308,142,'50 per trip',ink,'end',15)}
    {rect(257,166,132,47,wash)}
    {label(323,195,'Wash')}
    {path('M257 190H101V95 M101 190V244H147',1.65)}
    {circle(101,190,3,ink,ink)}
    {arrow(227,190,137,190,ink,true,1.55)}
    {arrow(101,146,101,95,ink,true,1.55)}
    {arrow(147,244,190,244,ink,true,1.55)}
    {label(154,178,'After wash',inside,'start',15)}
    {label(84,135,'Reuse',ink,'end')}
    {label(199,249,'Retire at 16 or 24 uses',ink,'start',14)}
  </>),
} satisfies Figures
