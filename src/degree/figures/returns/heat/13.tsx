import {drawing,type PairDrawings,ink,paper,wash,gray,inside,path,rect,label} from '../../Ink'

export default {
  b:drawing('Concentration across two layers',
    'A gas film of resistance 40 s/m lies next to the 11 mol/m³ outer boundary. Its interface with the porous layer has unknown concentration. The porous layer has resistance 120 s/m and ends at 3 mol/m³.',182,<>
      {rect(81,48,129,91,wash)}
      {rect(210,48,129,91,paper)}
      {path('M210 32 V148',2,inside)}
      {label(210,23,'interface',inside,'middle',17)}
      {label(145,83,'gas film',ink,'middle',17)}
      {label(145,112,'40 s/m',ink,'middle',17)}
      {label(275,83,'porous',ink,'middle',17)}
      {label(275,112,'120 s/m',ink,'middle',17)}
      {label(44,86,'11',ink,'middle',18)}
      {label(44,110,'mol/m³',ink,'middle',16)}
      {label(378,86,'3',ink,'middle',18)}
      {label(378,110,'mol/m³',ink,'middle',16)}
      {label(81,164,'outer',gray)}{label(339,164,'inner',gray)}
    </>)
} satisfies PairDrawings
