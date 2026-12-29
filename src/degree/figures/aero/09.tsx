import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,type Figures} from '../Ink'

export default {
  'example-1':drawing("Pressure taps in downstream order",
    "Two flush taps sit 0.050 m apart along the direction of the free stream. The upstream coefficient is −1.3 and the downstream coefficient is −0.5. Both use the same reference pressure.",176,<>
    {arrow(60,27,148,27,motion,true)}
    {label(165,32,'Downstream',motion,'start')}
    {hatch(49,84,322,23)}
    {[103,317].map((x,i)=><g key={x}>
      {rect(x-5,84,10,23,paper,ink)}{path(`M${x-4} 84h8`,3,paper)}
      {label(x,71,i?'Cₚ = −0.5':'Cₚ = −1.3',inside)}
    </g>)}
    {span(103,317,157,111,'0.050 m')}
  </>),
  'example-2':drawing("A linear layer and a uniform outer stream",
    "Between the wall and 6 mm the horizontal velocity rises linearly to the external value. Above the layer it is uniform. The dashed vertical line shows the outer velocity at all heights.",240,<>
    {hatch(33,201,338,14)}
    {path('M97 16V201 M97 201L292 75V16',1.5)}
    {path('M292 75V201 M64 75H322',1.05,gray,'none','4 4')}
    {[1,2,3,4,5,6,7,8].map(n=><g key={n}>
      {arrow(97,201-21*n,97+195*Math.min(1,n/6),201-21*n,motion,true,1.4)}
    </g>)}
    {path('M64 75V201 M61 83L64 75L67 83 M61 193L64 201L67 193',1,gray)}
    {label(34,143,'6 mm')}
    {label(320,38,'Uₑ',motion)}
    {label(317,105,'δ')}
    {label(207,233,'Wall',gray)}
  </>),
  'assignment':drawing("Increasing and decreasing angle sweeps",
    "The two branches are compared at the same five angles on one lift scale. Filled circles are increasing-incidence readings. Open squares are decreasing-incidence readings, listed by angle. The points show the reported central values.",354,<>
    {path('M57 14V282H402',1.35,gray)}
    {[.9,1,1.1,1.2].map(v=><g key={v}>
     {path(`M57 ${282-720*(v-.84)}H397`,1,gray,'none','4 5')}
     {label(48,287-720*(v-.84),v.toFixed(1),gray,'end',15)}
    </g>)}
    {[8,10,12,14,16].map((a,i)=>{
     const x=86+73*i
     return <g key={a}>
       {circle(x,282-720*([.88,1.06,1.17,1.14,.94][i]-.84),2.6,inside,inside)}
       {rect(x-2.6,282-720*([.87,1.04,1.09,1,.93][i]-.84)-2.6,5.2,5.2,paper,ink)}
       {label(x,304,String(a)+'°')}
     </g>
    })}
    {circle(54,334,4,inside,inside)}{label(68,339,'Increasing',inside,'start',15)}
    {rect(224,330,8,8,paper)}{label(240,339,'Decreasing',ink,'start',15)}
    {label(101,51,'CL',gray)}
  </>),
} satisfies Figures
