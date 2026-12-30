import {drawing,type PairDrawings,ink,wash,red,gray,green,path,circle,label,hatch} from '../../Ink'

export default {
  a:drawing('Bead in contact with a surface',
    'A bead in contact with a hot surface gives a 74 °C reading. The contact conductance is 0.18 W/K. The 20 °C air couples to the bead with a conductance of 0.02 W/K.',218,<>
      {hatch(39,153,342,20,10)}
      {circle(168,112,40,wash,ink,2)}
      {path('M181 75 L202 22 M192 80 L212 25',1.8)}
      {label(168,119,'74 °C',ink,'middle',17)}
      {path('M170 152 L247 128 H301 M130 101 L102 76 H49',1.3,gray)}
      {circle(168,152,3,red)}{circle(129.5,101,3,green)}
      {label(308,114,'0.18 W/K',red,'middle',17)}
      {label(85,62,'0.02 W/K',green,'middle',17)}
      {label(303,43,'air 20 °C',green,'middle',18)}
      {label(210,202,'hot surface',ink,'middle',18)}
    </>)
} satisfies PairDrawings
