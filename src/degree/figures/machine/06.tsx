import {drawing,arrow,axis,circle,hatch,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Flange under combined loading",
    "Two centered separating loads P pull the halves apart. Two identical bolts retain 10 kN each before loading. Opposite shear forces of 2.4 kN act across the single mating plane, shown with exaggerated offsets.",232,<>
    {[103,317].map(x=><g key={x}>
      {path(`M${x-20} 69v-17l6-5h28l6 5v17Z M${x-20} 153v19l6 5h28l6-5v-19Z`,1.6,ink,wash)}
      {rect(x-8,69,16,84,paper)}
      {path(`M${x-5} 129v21 M${x+5} 129v21 M${x-20} 55h40 M${x-20} 169h40`,1,gray)}
      {axis(x,32,x,184)}
    </g>)}
    {[[67,26],[113,194],[327,26]].map(([x,w])=><g key={x}>{hatch(x,69,w,42)}{hatch(x,111,w,42)}</g>)}
    {[false,true].map((flip,i)=><g key={i} transform={flip?'translate(420 222) scale(-1 -1)':undefined}>
      {path('M182 69L199 52V39H221V52L238 69',1.6,ink,wash)}
      {arrow(210,37,210,7)}
      {arrow(9,106,65,106)}
    </g>)}
    {label(228,25,'P',red)}{label(192,210,'P',red)}
    {label(33,89,'2.4 kN',red,'middle',14)}{label(386,145,'2.4 kN',red,'middle',14)}
    {path('M67 111H353',2,inside)}
    {label(210,102,'μ = 0.20',inside)}
    {label(210,136,'10 kN each',inside)}
    {label(90,215,'Section · NTS',gray,'middle',14)}
  </>),
  'example-3':drawing("Crosshead travel in a tensile test",
    "From zero load, recorded travel rises at 0.003 mm per kN up to 12 kN, then at 0.006 mm per kN. Both slopes include the same frame contribution of 0.002 mm per kN.",245,<>
    {path('M49 37V187H391',1.35)}
    {label(40,22,'Crosshead travel, mm',ink,'start')}
    {path('M49 187L241 121L369 33',2.5,inside)}
    {path('M241 121V192',1,gray,'none','4 3')}{circle(241,121,3.5,inside,inside)}
    {path('M135 156L109 125H66 M309 74L278 54H255',1,gray)}
    {label(66,116,'0.003 mm/kN',inside,'start')}{label(252,58,'0.006 mm/kN',inside,'end')}
    {label(49,207,'0')}{label(241,207,'12')}{label(391,208,'Load, kN',ink,'end')}
    {label(210,235,'Includes 0.002 mm/kN from frame',gray,'middle',14)}
  </>),
} satisfies Figures
