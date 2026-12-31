import {drawing,ink,wash,red,inside,path,rect,label,axis,arrow,hatch} from '../../Ink'

export default drawing('Carriage drive and drag',
  'A carriage of mass m starts at x equal to zero. The positive coordinate and drive direction point right. A dashpot marked c links the carriage to the wall on its left.',197,<>
    {hatch(19,53,15,81)}
    {path('M34 94 H75 M120 76 H75 V112 H120 M105 78 V110 M105 94 H151',2,ink)}
    {rect(151,51,124,88,wash,ink,3)}
    {label(213,94,'carriage',ink,'middle',17)}
    {label(213,121,'m',ink,'middle',18)}
    {path('M130 145 H298',1.65)}
    {axis(213,140,213,167)}
    {label(213,185,'x = 0',ink,'middle',17)}
    {label(89,61,'c',inside,'middle',18)}
    {arrow(282,94,384,94,red)}
    {label(340,77,'+ drive',red,'middle',17)}
    {arrow(215,26,326,26,ink,true,1.6)}
    {label(348,32,'x',ink,'middle',18)}
  </>)
