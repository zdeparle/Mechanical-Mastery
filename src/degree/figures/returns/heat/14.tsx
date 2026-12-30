import {drawing,type PairDrawings,ink,wash,red,gray,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Component path to the case sensor',
    'All 12 W flow from the component to the case through a resistance between 0.40 and 0.55 K/W. The reading is on the case side. Its absolute error is bounded by 1.5 K.',186,<>
      {rect(16,55,125,70,wash,ink,6)}
      {rect(303,55,101,70,wash,ink,6)}
      {label(78,96,'component',ink,'middle',18)}
      {label(354,84,'case',ink,'middle',17)}
      {label(354,110,'61 °C',ink,'middle',18)}
      {arrow(141,90,302,90,red)}
      {label(222,74,'12 W',red,'middle',18)}
      {label(215,34,'0.40 to 0.55 K/W',ink,'middle',17)}
      {path('M347 125 V139',1.2,gray)}
      {label(304,158,'|error| ≤ 1.5 K',ink,'middle',17)}
    </>)
} satisfies PairDrawings
