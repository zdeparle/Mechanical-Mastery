import {drawing,type PairDrawings,ink,wash,inside,path,rect,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('Probe positions in a slab',
    'Two probes in a slab read 58 °C at 2 mm and 52 °C at 8 mm. The flux is required at 5 mm. The x coordinate increases to the right. Only the probe readings are shown.',168,<>
      {rect(24,62,372,42,wash,ink,4)}
      {axis(18,83,402,83)}
      {path('M81 45 V119 M339 45 V119',1.35)}
      {circle(81,83,5,ink)}{circle(339,83,5,ink)}
      {path('M210 55 V115',1.6,inside,'none','5 4')}
      {label(81,33,'58 °C',ink,'middle',18)}
      {label(339,33,'52 °C',ink,'middle',18)}
      {label(210,33,'section',inside,'middle',17)}
      {label(81,141,'2 mm',ink,'middle',17)}
      {label(210,141,'5 mm',inside,'middle',17)}
      {label(339,141,'8 mm',ink,'middle',17)}
      {arrow(134,154,176,154,ink,true,1.2)}{label(119,159,'x',ink,'middle',17)}
    </>)
} satisfies PairDrawings
