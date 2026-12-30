import {drawing,type PairDrawings,ink,wash,red,motion,path,rect,label,arrow} from '../../Ink'

export default {
  b:drawing('Piston motion and gas force',
    'The gas is on the left of the piston. Its 400 N force acts to the right. The piston moves 30 mm to the left. The arrows indicate distinct quantities.',181,<>
      {path('M42 34 V147 H375 M42 34 H375',2.4)}
      {rect(205,36,26,109,wash)}
      {rect(231,85,149,13,wash)}
      {arrow(109,91,205,91,red)}
      {arrow(322,61,239,61,motion)}
      {label(150,75,'400 N',red,'middle',17)}
      {label(283,48,'30 mm',motion,'middle',17)}
      {label(119,124,'gas',ink,'middle',18)}
      {label(219,170,'piston',ink,'middle',17)}
    </>)
} satisfies PairDrawings
