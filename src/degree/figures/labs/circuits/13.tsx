import {drawing,ink,paper,wash,red,path,circle,label,arrow} from '../../Ink'

export default drawing("One converter bin",
  "Input v and bounded analog error e enter a summing junction ahead of an eight-bit converter. The code c includes its lower bin edge. The upper edge belongs to the next code.",239,<>
    {label(105,24,'analog error e',ink,'middle',16)}
    {arrow(105,35,105,58,red,false,1.6)}
    {label(35,58,'v',ink,'middle',19)}
    {arrow(19,80,83,80,ink,false,1.65)}
    {circle(105,80,21,paper,ink,1.8)}
    {path('M96 80 H114 M105 71 V89',1.7)}
    {arrow(126,80,227,80,ink,false,1.55)}
    {label(176,63,'v + e',red,'middle',18)}
    {path('M228 47 H325 L343 80 L325 113 H228Z',1.7,ink,wash)}
    {label(282,76,'8-bit')}
    {label(282,97,'converter')}
    {arrow(343,80,400,80,ink,false,1.55)}
    {label(375,61,'c',ink,'middle',19)}
    {arrow(23,164,399,164,ink,true,1.45)}
    {path('M102 164 H304',3.6,red)}
    {circle(102,164,6,red,red,1.9)}
    {circle(304,164,6,paper,red,2)}
    {label(203,146,'code c',red,'middle',18)}
    {label(102,195,'10c',ink,'middle',18)}
    {label(304,195,'10(c + 1)',ink,'middle',18)}
    {label(204,225,'v + e (mV)',ink)}
  </>)
