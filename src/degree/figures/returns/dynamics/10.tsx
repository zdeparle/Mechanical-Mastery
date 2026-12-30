import {drawing,type PairDrawings,ink,paper,wash,gray,motion,path,rect,circle,label,axis,arrow} from '../../Ink'

export default {
  b:drawing('Roller between moving belts',
    'The upper horizontal belt moves right at 0.70 m/s and the lower belt moves left at 0.20 m/s. The same 75 mm roller radius reaches each contact. There is no fixed axle.',225,<>
      {rect(27,38,366,14,wash)}{rect(27,174,366,14,wash)}
      {path('M27 38 l8 14 m6 -14 l8 14 m6 -14 l8 14 M393 188 l-8 -14 m-6 14 l-8 -14 m-6 14 l-8 -14',1,gray)}
      {circle(204,113,61,paper,ink,2)}
      {axis(204,33,204,191)}{axis(110,113,295,113)}{circle(204,113,3,ink)}
      {arrow(216,23,391,23,motion)}
      {label(193,29,'+0.70 m/s',motion,'end',18)}
      {arrow(133,204,83,204,motion)}
      {label(154,211,'−0.20 m/s',motion,'start',18)}
      {path('M204 113 L247.13 69.87 H325',1.4)}
      {path('M237 75.6 L247.13 69.87 L241.4 80 Z',1,ink,ink)}
      {label(308,95,'75 mm',ink,'middle',18)}
    </>)
} satisfies PairDrawings
