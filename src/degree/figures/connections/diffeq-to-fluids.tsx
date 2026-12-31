import {drawing,ink,paper,wash,gray,motion,inside,path,rect,circle,label,arrow,hatch,type PairDrawings} from '../Ink'

export default {
  a:drawing('Midgap in the coating oil',
    'The oil lies in a 2.00 mm gap between a fixed lower bed at y = 0 and a belt moving to the right at 0.120 m/s. The mark indicates the midpoint across the gap.',220,<>
      {hatch(51,166,268,16)}
      {rect(51,72,268,16,wash)}
      {path('M67 72 l6 16 M90 72 l6 16 M113 72 l6 16 M136 72 l6 16 M159 72 l6 16 M182 72 l6 16 M205 72 l6 16 M228 72 l6 16 M251 72 l6 16 M274 72 l6 16 M297 72 l6 16',1,gray)}
      {arrow(137,58,287,58,motion)}
      {label(213,44,'0.120 m/s',motion)}
      {label(58,54,'Belt',ink,'start')}
      {label(185,205,'Fixed bed')}
      {arrow(43,166,43,99,ink,true,1.5)}
      {label(28,95,'y')}
      {arrow(43,166,109,166,ink,true,1.5)}
      {label(112,155,'+x')}
      {path('M324 88 H348 M324 166 H348 M340 88 V166',1,gray)}
      {path('M337 96 L340 88 L343 96 Z M337 158 L340 166 L343 158 Z',1,gray,gray)}
      {label(331,134,'2.00 mm',inside,'end')}
      {path('M84 127 H147',1.4,inside,'none','4 4')}
      {circle(147,127,4,paper,inside,2)}
      {label(161,133,'Halfway',inside,'start')}
    </>),
  b:drawing('Oil at the moving boundary',
    'The bed remains fixed. The belt travels along positive x at 0.120 m/s. The specified zero shear is at the belt face in contact with the oil.',220,<>
      {hatch(51,166,268,16)}
      {rect(51,72,268,16,wash)}
      {path('M67 72 l6 16 M90 72 l6 16 M113 72 l6 16 M136 72 l6 16 M159 72 l6 16 M182 72 l6 16 M205 72 l6 16 M228 72 l6 16 M251 72 l6 16 M274 72 l6 16 M297 72 l6 16',1,gray)}
      {arrow(137,58,287,58,motion)}
      {label(213,44,'0.120 m/s',motion)}
      {label(58,54,'Belt',ink,'start')}
      {label(185,205,'Fixed bed')}
      {arrow(43,166,43,99,ink,true,1.5)}
      {label(28,95,'y')}
      {arrow(43,166,109,166,ink,true,1.5)}
      {label(112,155,'+x')}
      {path('M324 88 H348 M324 166 H348 M340 88 V166',1,gray)}
      {path('M337 96 L340 88 L343 96 Z M337 158 L340 166 L343 158 Z',1,gray,gray)}
      {label(331,134,'2.00 mm',inside,'end')}
      {path('M53 88 H317',3,inside)}
      {path('M182 89 V106',1,inside)}
      {label(165,129,'Zero shear',inside)}
    </>),
} satisfies PairDrawings
