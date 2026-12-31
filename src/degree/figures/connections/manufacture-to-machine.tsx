import {drawing,ink,red,gray,inside,path,label,arrow,type PairDrawings} from '../Ink'

export default {
  b:drawing('Line welds and offset load',
    'In the plate plane, x points right and y points up. Both welds run from y = −30 to +30 mm, at x = ±20 mm. A downward 3600 N force acts at x = +30 mm.',269,<>
      {path('M86 127 H366 M205 218 V15',1.2,gray)}
      {arrow(337,127,366,127,ink,true,1.5)}
      {arrow(205,44,205,15,ink,true,1.5)}
      {label(382,133,'x')}
      {label(221,21,'y')}
      {path('M155 52 V202 M255 52 V202',4,inside)}
      {path('M87 52 H147 M87 202 H147 M155 210 V231 M255 210 V231',1,gray,'none','3 4')}
      {label(80,58,'+30 mm',ink,'end')}
      {label(80,208,'−30 mm',ink,'end')}
      {label(155,250,'−20 mm')}
      {label(255,250,'+20 mm')}
      {label(194,146,'O',ink,'end')}
      {path('M280 105 V202',1,red,'none','5 5')}
      {arrow(280,22,280,105,red)}
      {label(296,51,'3600 N',red,'start')}
      {label(295,76,'x = +30 mm',red,'start')}
      {path('M259 172 H302',1.2,inside)}
      {label(311,177,'Weld',inside,'start')}
    </>),
} satisfies PairDrawings
