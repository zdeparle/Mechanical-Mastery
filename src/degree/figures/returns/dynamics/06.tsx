import {drawing,type PairDrawings,ink,wash,gray,motion,path,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('Two marks on a turning plate',
    'B is 120 mm to the right and 60 mm above A. The plate turns counterclockwise at 5 rad/s. The arrow at A indicates the given velocity in right and up components.',253,<>
      {path('M105 114 L269 31 Q293 16 319 36 L344 72 Q357 96 327 118 L263 179 H153 Q115 180 106 167 Z',1.8,ink,wash)}
      {axis(118,135,350,135)}{axis(140,112,140,199)}
      {path('M296 57 H360 M296 135 H360 M353 57 V135',1,gray)}
      {path('M350 66 L353 57 L356 66 Z M350 126 L353 135 L356 126 Z',1,ink,ink)}
      {label(381,102,'60 mm')}
      {path('M296 63 V188 M296 211 V225 M140 143 V188 M140 211 V225 M140 220 H296',1,gray)}
      {path('M149 217 L140 220 L149 223 Z M287 217 L296 220 L287 223 Z',1,ink,ink)}
      {label(218,239,'120 mm',ink,'middle',17)}
      {path('M135 64 A42 42 0 0 0 51 64',2,motion,'none','6 4')}
      {path('M46 54 L51 64 L55 53 Z',1.6,motion,motion)}
      {label(93,85,'+5 rad/s',motion,'middle',17)}
      {arrow(140,135,228,157,motion)}
      {circle(140,135,4,ink)}{circle(296,57,4,ink)}
      {label(126,124,'A',ink,'middle',18)}{label(278,56,'B',ink,'middle',18)}
      {label(218,204,'(+0.40, −0.10) m/s',motion)}
    </>)
} satisfies PairDrawings
