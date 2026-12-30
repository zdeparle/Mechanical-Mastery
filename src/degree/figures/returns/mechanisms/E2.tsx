import {drawing,type PairDrawings,ink,wash,motion,path,rect,label,axis,span,hatch} from '../../Ink'

export default {
  a:drawing('Ties between rigid plates',
    'In the unloaded view both 400 mm ties run perpendicular to the same rigid plates. The upper tie has area 20 mm² and modulus 70 GPa. The lower has 12 mm² and 180 GPa. The separation then increases by 0.20 mm.',234,<>
      {hatch(52,56,20,144)}{hatch(348,56,20,144)}
      {rect(72,88,276,14,wash)}{rect(72,167,276,10,wash)}
      {axis(38,95,382,95)}{axis(38,172,382,172)}
      {span(72,348,36,53,'400 mm')}
      {path('M72 114 H84 V102 M336 114 H348 M336 114 V102',1.2)}
      {label(210,77,'20 mm²   70 GPa',ink,'middle',18)}
      {label(210,155,'12 mm²   180 GPa',ink,'middle',18)}
      {label(210,220,'separation  +0.20 mm',motion,'middle',17)}
    </>)
} satisfies PairDrawings
