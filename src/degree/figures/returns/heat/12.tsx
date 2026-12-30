import {drawing,type PairDrawings,ink,wash,red,green,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Stream ends in a counterflow unit',
    'The hot stream runs from 90 °C on the left to 60 °C on the right. The cold stream runs from 20 °C on the right to 80 °C on the left. The arrows represent stream direction only.',166,<>
      {rect(99,22,222,121,wash,ink,8)}
      {path('M99 82 H321',2)}
      {arrow(92,55,330,55,red,true,2.2)}
      {arrow(330,113,92,113,green,true,2.2)}
      {label(50,61,'90 °C',red,'middle',18)}
      {label(371,61,'60 °C',red,'middle',18)}
      {label(371,119,'20 °C',green,'middle',18)}
      {label(50,119,'80 °C',green,'middle',18)}
    </>),
  b:drawing('Capacity rates at two inlets',
    'The hot stream enters from the left at 110 °C with a capacity rate of 0.9 kW/K. The cold stream enters from the right at 30 °C with a capacity rate of 1.5 kW/K. Neither exit temperature is supplied.',180,<>
      {rect(98,17,224,146,wash,ink,8)}
      {path('M98 90 H322',2)}
      {arrow(90,66,376,66,red,true,2.1)}
      {arrow(330,139,44,139,green,true,2.1)}
      {label(47,72,'110 °C',red,'middle',18)}
      {label(372,145,'30 °C',green,'middle',18)}
      {label(210,48,'0.9 kW/K',red,'middle',18)}
      {label(210,122,'1.5 kW/K',green,'middle',18)}
    </>)
} satisfies PairDrawings
