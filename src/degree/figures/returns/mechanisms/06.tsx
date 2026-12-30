import {drawing,type PairDrawings,ink,paper,wash,gray,motion,path,rect,circle,label,axis} from '../../Ink'

export default {
  b:drawing('Sun, ring and carrier',
    'A face view shows one planet between the 20-tooth sun and the 80-tooth ring. Their circles show pitch geometry. The carrier joins the center to the planet pin. The sun is at +900 rpm and the carrier at +120 rpm.',259,<>
      {circle(132,120,103,wash)}{circle(132,120,92,paper,ink,2)}
      {circle(132,120,23,wash,ink,1.8)}
      {circle(189.5,120,34.5,paper,ink,1.8)}
      {axis(18,120,242,120)}{axis(132,12,132,237)}
      {rect(124,113,73.5,14,wash,ink,7)}
      {circle(132,120,4)}{circle(189.5,120,4)}
      {path('M158 26 L246 26 M145 102 L211 71 H245 M169 126 L216 159 H245',1.25,gray)}
      {circle(158,26,2,ink)}{circle(145,102,2,ink)}{circle(169,126,2,ink)}
      {label(253,32,'80-tooth ring',ink,'start',17)}
      {label(253,77,'20-tooth sun',ink,'start',17)}
      {label(253,101,'+900 rpm',motion,'start',18)}
      {label(253,165,'carrier',ink,'start',17)}
      {label(253,189,'+120 rpm',motion,'start',18)}
      {label(132,246,'pitch circles',gray,'middle',16)}
    </>)
} satisfies PairDrawings
