import {drawing,type PairDrawings,ink,wash,gray,inside,path,label,axis,span,hatch} from '../../Ink'

export default {
  a:drawing('Shaft and exposed key flank',
    'The circular shaft is 30 mm in diameter. The end view marks 3 mm of effective contact height on the key flank above the shaft seat. The engagement length runs into the page.',258,<>
      {path('M147 55.66 A80 80 0 1 0 187 55.66 V72 H147 Z',1.7,ink,wash)}
      {path('M147 55.66 A80 80 0 0 1 187 55.66',1,gray,'none','5 4')}
      {hatch(147,39.66,40,32.34)}
      {axis(51,133.12,265,133.12)}{axis(167,20,167,222)}
      {path('M187 40 V55.66',3.2,inside)}
      {path('M193 39.66 H277 M193 55.66 H277 M266 13 V39.66 M266 55.66 V85',1.1,gray)}
      {path('M263 30.66 L266 39.66 L269 30.66 Z M263 64.66 L266 55.66 L269 64.66 Z',1,ink,ink)}
      {label(280,54,'3 mm',inside,'start',18)}
      {label(314,102,'loaded',inside,'middle',16)}
      {label(314,124,'flank',inside,'middle',16)}
      {label(119,32,'key',ink,'middle',17)}
      {label(167,172,'shaft',ink,'middle',18)}
      {span(87,247,244,144,'30 mm')}
    </>)
} satisfies PairDrawings
