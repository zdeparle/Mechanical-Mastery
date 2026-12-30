import {drawing,type PairDrawings,ink,wash,green,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Two fittings and their reference speeds',
    'The first fitting uses K of 1.5 based on 2 m/s. The second uses K of 0.5 based on 4 m/s. The boxes identify consecutive fittings, with no particular pipe shape assumed.',169,<>
      {rect(57,51,128,63,wash,ink,5)}{rect(237,51,128,63,wash,ink,5)}
      {arrow(12,82,53,82,green,true)}{arrow(185,82,233,82,green,true)}{arrow(365,82,407,82,green,true)}
      {label(121,33,'first',ink,'middle',17)}
      {label(301,33,'second',ink,'middle',17)}
      {label(121,89,'K = 1.5',ink,'middle',18)}
      {label(301,89,'K = 0.5',ink,'middle',18)}
      {label(121,144,'2 m/s',green,'middle',18)}
      {label(301,144,'4 m/s',green,'middle',18)}
    </>)
} satisfies PairDrawings
