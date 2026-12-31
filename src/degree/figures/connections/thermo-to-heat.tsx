import {drawing,ink,wash,red,green,inside,path,rect,label,arrow,type PairDrawings} from '../Ink'

export default {
  b:drawing('Thermal boundary of the condenser',
    'A steady saturated mixture enters at 0.100 kg/s. The condenser removes 12.0 kW. Liquid at 4.00 K below saturation is the only outlet.',198,<>
      {rect(128,74,164,77,wash,ink,5)}
      {path('M128 102 H35 V123 H128 M292 102 H388 V123 H292',1.6,ink,wash)}
      {arrow(13,112,108,112,green)}
      {arrow(315,112,405,112,green)}
      {label(210,118,'Condenser')}
      {label(66,63,'Saturated')}
      {label(66,86,'mixture')}
      {label(66,155,'0.100 kg/s',green)}
      {label(348,86,'Liquid')}
      {label(344,155,'4.00 K',inside)}
      {label(311,180,'below saturation',inside)}
      {arrow(210,73,210,13,red)}
      {label(223,42,'12.0 kW',red,'start')}
    </>),
} satisfies PairDrawings
