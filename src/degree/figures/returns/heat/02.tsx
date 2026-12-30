import {drawing,type PairDrawings,ink,paper,wash,gray,path,circle,label,axis} from '../../Ink'

export default {
  a:drawing('Concentric pipe insulation',
    'Viewed end on, the inner layer spans 8 to 16 mm radius. The outer runs from 16 to 32 mm radius. Conductivities are 0.08 and 0.04 W/(m·K), respectively, along a 1.0 m pipe length.',273,<>
      {circle(128,124,104,wash,ink,1.8)}
      {circle(128,124,52,paper,ink,1.6)}
      {circle(128,124,26,wash,ink,1.6)}
      {axis(15,124,244,124)}{axis(128,11,128,235)}
      {circle(128,124,1.8,ink)}
      {path('M201.54 50.46 L226 27 H252 M173.03 98 L228 73 H252 M154 124 H252',1.35)}
      {circle(201.54,50.46,2,ink)}{circle(173.03,98,2,ink)}{circle(154,124,2,ink)}
      {label(263,34,'32 mm radius',ink,'start',17)}
      {label(263,79,'16 mm radius',ink,'start',17)}
      {label(263,130,'8 mm radius',ink,'start',17)}
      {label(248,174,'k in W/(m·K)',gray,'start',16)}
      {label(248,199,'inner  0.08',ink,'start',17)}
      {label(248,224,'outer  0.04',ink,'start',17)}
      {label(127,259,'length 1.0 m',ink,'middle',17)}
    </>)
} satisfies PairDrawings
