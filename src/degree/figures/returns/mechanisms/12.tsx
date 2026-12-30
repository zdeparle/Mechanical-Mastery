import {drawing,type PairDrawings,ink,wash,motion,rect,label,axis,arrow,hatch} from '../../Ink'

export default {
  b:drawing('Motion of the two right seats',
    'From the left locating end the right shaft seat moves right by 0.245 mm and the right housing seat by 0.105 mm. Arrows show absolute travel on a common scale. The separate assembly offset is omitted.',215,<>
      {rect(53,38,195,31,wash,ink,2)}
      {hatch(53,136,195,31,9)}
      {axis(53,22,53,184)}{axis(248,20,248,188)}
      {label(149,60,'shaft',ink,'middle',18)}
      {label(149,158,'housing',ink,'middle',18)}
      {arrow(248,53,395,53,motion)}
      {arrow(248,151,311,151,motion)}
      {label(322,38,'0.245 mm',motion,'middle',17)}
      {label(313,136,'0.105 mm',motion,'middle',17)}
      {label(53,202,'left end',ink,'middle',16)}
      {label(248,202,'right seats',ink,'middle',16)}
    </>)
} satisfies PairDrawings
