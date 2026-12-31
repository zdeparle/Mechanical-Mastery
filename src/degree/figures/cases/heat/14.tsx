import {arrow,drawing,gray,hatch,label,motion,paper,path,rect,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Wet sheet and surroundings',
    'An insulated backing supports a heater and a continuously wet sheet. The exposed area is 0.0750 m². Water arrives at surface temperature T. Vapour enters the air above the sheet. The air and enclosing black surfaces are at 22.0 °C. The wavy line denotes radiation. Heat flow to each surrounding medium depends on T.',247,<>
      {path('M18 62V13H402V62',2.6)}
      {label(210,35,'Black enclosure at 22.0 °C')}
      {arrow(43,62,360,62,motion)}
      {label(174,57,'Air at 22.0 °C',motion)}
      {arrow(195,118,195,77,motion)}
      {arrow(227,118,227,77,motion)}
      {label(241,99,'Vapour',motion,'start')}
      {path('M323 123 q-8 -4 0 -8 t0 -8 t0 -8 t0 -8 t0 -8',1.7,gray)}
      {label(330,102,'Radiation',gray,'start',15)}
      {rect(73,127,274,28,paper)}
      {path('M73 126q9 -7 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0',1.5,motion)}
      {label(210,147,'Wet sheet at T')}
      {label(80,91,'Water at T')}
      {path('M29 98V140H45',1.6,motion,'none','6 4')}
      {arrow(45,140,71,140,motion)}
      {rect(73,155,274,31,wash)}
      {path('M82 170H98l5 -7 10 14 10 -14 10 14 5 -7H146 M274 170H282l5 -7 10 14 10 -14 10 14 5 -7H338',1.5,red)}
      {label(210,176,'Heater',red)}
      {hatch(73,186,274,16,10)}
      {label(210,228,'Insulated backing')}
    </>)
} satisfies {main:Drawing}
