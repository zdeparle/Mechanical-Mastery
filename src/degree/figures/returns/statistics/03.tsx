import {drawing,type PairDrawings,ink,paper,wash,red,gray,inside,path,rect,circle,label} from '../../Ink'

export default {
  b:drawing('Shared controller and two paths',
    'Both communication paths use the same controller. The controller’s success probability is 0.90. Given a working controller, the first path fails with probability 0.10 and the second with probability 0.20.',202,<>
      {rect(20,63,137,75,wash,ink,6)}
      {path('M157 101 H187 V45 H229 M187 101 V157 H229',1.9)}
      {circle(187,101,3.3,ink)}
      {rect(229,16,172,59,paper,ink,5)}
      {rect(229,127,172,59,paper,ink,5)}
      {label(88,88,'controller',ink,'middle',17)}
      {label(88,117,'success 0.90',inside,'middle',16)}
      {label(315,41,'path 1',ink,'middle',17)}
      {label(315,64,'failure 0.10',red,'middle',16)}
      {label(315,152,'path 2',ink,'middle',17)}
      {label(315,175,'failure 0.20',red,'middle',16)}
      {label(304,109,'given success',gray,'middle',16)}
    </>)
} satisfies PairDrawings
