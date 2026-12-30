import {drawing,type PairDrawings,ink,wash,gray,green,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Mixer with a shaft input',
    'Cool liquid enters the upper line at 25 °C and 0.55 kg/s. The lower inlet receives liquid at 70 °C. A shaft supplies 6 kW and the single outlet is at 40 °C. The hot inlet flow rate is unspecified.',211,<>
      {rect(152,74,127,117,wash,ink,13)}
      {path('M216 31 V141 M193 129 L239 153 M193 153 L239 129',2)}
      {arrow(216,15,216,84,ink,true)}
      {label(238,39,'6 kW',ink,'start',18)}
      {label(238,61,'shaft',gray,'start',16)}
      {arrow(20,97,165,97,green)}
      {arrow(20,172,165,172,green)}
      {arrow(266,133,392,133,green)}
      {label(85,48,'0.55 kg/s',green,'middle',17)}
      {label(85,75,'25 °C',green,'middle',18)}
      {label(85,153,'70 °C',green,'middle',18)}
      {label(334,113,'40 °C',green,'middle',18)}
    </>)
} satisfies PairDrawings
