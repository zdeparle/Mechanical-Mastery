import {drawing,arrow,circle,label,path,rect,ink,inside,motion,type Figures} from '../Ink'

export default {
  'example-2':drawing("Two slide contributions to one increment",
    "The first slide has unit gain and the second contributes through a factor of two. Their displacements add along a single output axis. The desired total increment is 10 mm.",177,<>
    {[47,127].map((y,i)=><g key={i}>
     {label(32,y+6,i?'Δq₂':'Δq₁',inside)}
     {arrow(58,y,112,y,ink,true,1.4)}
     {rect(112,y-19,51,38)}{label(137,y+5,i?'×2':'×1')}
     {path(`M163 ${y}H231`)}
     {arrow(231,y,231,i?101:73,ink,true,1.4)}
    </g>)}
    {circle(231,87,13)}{label(231,92,'+')}
    {arrow(244,87,390,87,motion)}
    {label(320,73,'Δx = 10 mm',motion)}
  </>),
} satisfies Figures
