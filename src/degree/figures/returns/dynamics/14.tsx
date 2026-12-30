import {drawing,type PairDrawings,ink,paper,wash,gray,motion,path,rect,circle,label,axis,arrow,hatch,hub} from '../../Ink'

export default {
  b:drawing('Crank pin in a translating yoke',
    'In this view the pin lies in a vertical slot. The angle from positive x to the crank is 210° counterclockwise. The crank radius is 0.080 m and the shaft reading is −6.0 N·m.',257,<>
      {path('M114 51 H137 Q144 51 144 58 V215 Q144 222 137 222 H114 Q106 222 106 215 V144 H25 V124 H106 V58 Q106 51 114 51 Z',1.8,ink,wash)}
      {hatch(42,114,39,9)}{hatch(42,145,39,9)}
      {rect(115,65,20,144,paper,ink,10)}
      {axis(13,134,391,134)}
      {arrow(363,134,391,134,ink,true,1.4)}{label(384,121,'+x',ink,'middle',17)}
      {path('M120.5 182.21 L217.5 126.21 L226.5 141.79 L129.5 197.79 A9 9 0 0 1 120.5 182.21 Z',1.6,ink,wash)}
      {circle(125,190,8)}{hub(222,134,13)}
      {path('M277 134 A55 55 0 1 0 174.37 161.5',1.9,motion,'none','6 4')}
      {path('M173 151 L174.37 161.5 L165.8 154 Z',1.4,motion,motion)}
      {label(222,67,'210°',motion,'middle',18)}
      {path('M196 149 L226 201 H277',1,gray)}
      {path('M198 160 L196 149 L204 157 Z',1,ink,ink)}
      {label(235,221,'0.080 m',ink,'middle',17)}
      {label(240,30,'shaft −6.0 N·m',ink,'middle',17)}
      {label(125,243,'yoke',ink,'middle',17)}
    </>)
} satisfies PairDrawings
