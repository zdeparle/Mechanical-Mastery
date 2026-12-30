import {drawing,type PairDrawings,ink,wash,green,path,label,arrow} from '../../Ink'

export default {
  a:drawing('Temperatures at four machine ports',
    'The same flow passes through the compressor from 300 K to 540 K, then through the expander from 1200 K to 760 K. The arrows show the flow direction. The interconnecting heat-transfer devices are omitted.',212,<>
      {path('M145 28 L270 45 V79 L145 96 Z',1.8,ink,wash)}
      {path('M145 136 L270 119 V187 L145 170 Z',1.8,ink,wash)}
      {arrow(27,62,144,62,green)}{arrow(270,62,393,62,green)}
      {arrow(27,153,144,153,green)}{arrow(270,153,393,153,green)}
      {label(210,68,'compressor',ink,'middle',16)}
      {label(205,159,'expander',ink,'middle',16)}
      {label(80,45,'300 K',green,'middle',18)}
      {label(331,45,'540 K',green,'middle',18)}
      {label(80,136,'1200 K',green,'middle',18)}
      {label(331,136,'760 K',green,'middle',18)}
    </>)
} satisfies PairDrawings
