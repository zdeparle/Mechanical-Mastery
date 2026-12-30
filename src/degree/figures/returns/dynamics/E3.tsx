import {drawing,type PairDrawings,ink,paper,wash,red,gray,path,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('Thrust above the mass center',
    'A 75 N thrust points right along a horizontal line 80 mm above the mass center G. The outline shows the body before the thrust is moved.',194,<>
      {path('M58 82 Q56 33 106 32 H227 L271 55 V139 Q271 166 237 166 H96 Q58 166 58 136 Z',1.8,ink,wash)}
      {axis(35,55,298,55)}{axis(35,135,197,135)}
      {path('M93 55 H80 M93 135 H80 M87 55 V135',1,gray)}
      {path('M84 64 L87 55 L90 64 Z M84 126 L87 135 L90 126 Z',1,ink,ink)}
      {label(129,101,'80 mm',ink,'middle',18)}
      {circle(187,135,8,paper)}{path('M187 127 A8 8 0 0 1 195 135 H187 Z M187 143 A8 8 0 0 1 179 135 H187 Z',1,ink,ink)}
      {label(207,141,'G',ink,'start',18)}
      {circle(271,55,3,red,red)}{arrow(271,55,386,55)}
      {label(332,41,'75 N',red,'middle',19)}
    </>)
} satisfies PairDrawings
