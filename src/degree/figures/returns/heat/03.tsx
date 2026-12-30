import {drawing,type PairDrawings,ink,wash,gray,inside,path,rect,label,span} from '../../Ink'

export default {
  b:drawing('Generating wall and its faces',
    'A section of the wall shows the full 30 mm between the two faces at 45 °C. The material generates heat at 4.0 MW/m³. The dashed mark identifies the center where temperature is requested.',199,<>
      {rect(90,31,240,105,wash)}
      {path('M90 31 V136 M330 31 V136',2.8,inside)}
      {path('M210 30 V137',1.4,gray,'none','6 4')}
      {label(210,21,'center',gray,'middle',16)}
      {label(210,91,'4.0 MW/m³',ink,'middle',18)}
      {label(47,91,'45 °C',inside,'middle',17)}
      {label(373,91,'45 °C',inside,'middle',17)}
      {span(90,330,183,141,'30 mm')}
    </>)
} satisfies PairDrawings
