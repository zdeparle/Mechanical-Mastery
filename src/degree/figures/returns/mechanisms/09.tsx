import {drawing,type PairDrawings,ink,wash,gray,path,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('Bending at one shaft cut',
    'One circular section of diameter 30 mm is seen end-on. The two centroidal axes are marked x and y. Their signed bending moments are +54 and −72 N·m respectively. Axes here are labels for the two given components.',229,<>
      {circle(131,108,73,wash,ink,1.7)}
      {axis(29,108,228,108)}{axis(131,183,131,17)}
      {arrow(206,108,232,108,ink,true,1.4)}{arrow(131,33,131,13,ink,true,1.4)}
      {label(245,115,'x',ink,'middle',18)}{label(115,25,'y',ink,'middle',18)}
      {circle(131,108,2.5,ink)}
      {path('M58 115 V217 M204 115 V217 M58 209 H204',1.1,gray)}
      {path('M67 206 L58 209 L67 212 Z M195 206 L204 209 L195 212 Z',1,ink,ink)}
      {label(131,201,'30 mm',ink,'middle',17)}
      {label(302,52,'about x',gray,'middle',16)}
      {label(302,82,'+54 N·m',ink,'middle',19)}
      {label(302,150,'about y',gray,'middle',16)}
      {label(302,178,'−72 N·m',ink,'middle',19)}
    </>)
} satisfies PairDrawings
