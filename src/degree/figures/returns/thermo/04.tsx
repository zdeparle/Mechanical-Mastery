import {drawing,type PairDrawings,ink,wash,red,path,rect,label,arrow} from '../../Ink'

export default {
  a:drawing('Two mechanical inputs and heat loss',
    'The piston compresses the contents with 12 kJ of work. The paddle is inside the sealed cylinder and receives 4 kJ through the shaft. During compression 5 kJ leaves as heat.',222,<>
      {path('M68 54 H345 M68 54 V176 H345',2.2)}
      {rect(267,55,22,120,wash)}
      {rect(289,108,99,14,wash)}
      {path('M36 98 H166 M155 79 L177 117 M177 79 L155 117',2.5)}
      {arrow(23,98,113,98,ink,true)}
      {arrow(395,115,295,115,ink,true)}
      {arrow(215,151,215,211,red)}
      {label(36,81,'4 kJ',ink,'middle',17)}
      {label(343,93,'12 kJ',ink,'middle',17)}
      {label(123,36,'shaft',ink,'middle',17)}
      {label(165,142,'paddle',ink,'middle',16)}
      {label(250,199,'5 kJ',red,'start',18)}
      {label(279,36,'piston',ink,'middle',17)}
    </>)
} satisfies PairDrawings
