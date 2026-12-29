import {drawing,label,path,rect,circle,span,axis,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two relations on a circle',
    'A circle with diameter 10 mm has its center on one fixed vertical construction line. No horizontal line is fixed through the center. The diameter and center-on-line relation are the only given constraints.',231,<>
    {axis(170,20,170,212)}
    {circle(170,115,63,'none',ink,2)}
    {circle(170,115,4,inside,inside)}
    {path('M206 63L238 22H274',1.2,gray)}
    {label(287,28,'Ø10 mm',ink,'start')}
    {path('M173 115L251 107H301',1,inside)}
    {label(315,113,'Center',inside,'start')}
    {path('M171 197H232',1,gray)}
    {label(241,202,'Fixed line',gray,'start')}
  </>),
  'example-2':drawing('A plate before the width edit',
    'The original plate is 90 mm wide. A hole axis lies 45 mm from the left edge. A separate dashed line at the right shows the proposed 110 mm width. No revised hole center has been marked.',261,<>
    {rect(44,48,270,119,wash,ink)}
    {path('M314 48H374V167H314',1.6,motion,'none','6 4')}
    {circle(179,107.5,23)}{axis(145,107.5,213,107.5)}{axis(179,42,179,181)}
    {span(44,179,32,44,'45 mm')}
    {span(44,314,202,173,'90 mm')}
    {span(44,374,243,175,'110 mm proposed')}
  </>),
  'problem-2':drawing('A centered pair on one pitch',
    'In plan two equal 8 mm holes sit on the same centerline, 48 mm apart. Their midpoint is on the centerline of a 76 mm wide plate. Side ligaments are left unmarked.',232,<>
    {rect(58,58,304,117,wash,ink)}
    {axis(38,116.5,382,116.5)}{axis(210,48,210,138)}
    {[114,306].map(x=><g key={x}>{circle(x,116.5,16)}{axis(x,40,x,147)}</g>)}
    {span(114,306,31,49,'48 mm')}{span(58,362,214,183,'76 mm')}
    {path('M123 130L153 153H173',1,gray)}
    {label(183,159,'2 × Ø8 mm',ink,'start')}
  </>)
} satisfies Figures
