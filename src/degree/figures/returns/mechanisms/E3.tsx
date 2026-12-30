import {drawing,type PairDrawings,ink,paper,wash,inside,path,rect,label,axis} from '../../Ink'

export default {
  b:drawing('Shaft with three takeoffs',
    'At left the motor transmits 160 N·m to the shaft. Outputs from left to right remove 45, 35 and 80 N·m. The marked cut is between the first two outputs.',192,<>
      {rect(23,65,73,64,wash,ink,9)}
      {rect(96,86,287,22,wash,ink,3)}
      {[145,268,353].map(x=><g key={x}>
      {rect(x-12,50,24,94,wash,ink,2)}
      {rect(x-18,79,36,36,paper,ink,3)}
      {path('M'+(x-12)+' 61h24 M'+(x-12)+' 133h24',1.1)}
      </g>)}
      {axis(15,97,400,97)}
      {label(59,55,'motor',ink,'middle',17)}
      {label(145,32,'45',ink,'middle',18)}
      {label(268,32,'35',ink,'middle',18)}
      {label(353,32,'80',ink,'middle',18)}
      {path('M209 56 V138',2,inside,'none','9 4 2 4')}
      {label(209,160,'cut',inside,'middle',17)}
      {label(59,156,'160 N·m',ink,'middle',17)}
      {label(310,179,'outputs in N·m',ink,'middle',16)}
    </>)
} satisfies PairDrawings
