import {drawing,type PairDrawings,ink,wash,red,green,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Two tubes in series',
    'Fluid enters the first tube at 20 °C and enters the second at 50 °C. The two tubes have identical walls at 80 °C. The outlet of the second tube has no recorded temperature.',184,<>
      {path('M22 83 H398 M22 111 H398',1.4)}
      {[66,249].map((x,i)=><g key={x}>
      {rect(x,68,105,15,wash,ink)}{rect(x,111,105,15,wash,ink)}
      {path('M'+x+' 83 h105 M'+x+' 111 h105',2.2,red)}
      {label(x+52,52,'80 °C',red,'middle',18)}
      {label(x+52,165,'tube '+(i+1),ink,'middle',16)}
      </g>)}
      {arrow(27,97,56,97,green,true)}
      {arrow(188,97,231,97,green,true)}
      {arrow(362,97,394,97,green,true)}
      {label(37,140,'20 °C',green,'middle',17)}
      {label(210,140,'50 °C',green,'middle',17)}
    </>)
} satisfies PairDrawings
