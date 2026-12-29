import {drawing, ink, paper, wash, red, gray, path, circle, label, arrow, span, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two known centers and two links",
    "On the x axis, A is at 20 mm and D at 100 mm. The coupler and output links are shown separately, each with a 50 mm distance between its pin centers. The shared point B is unplaced.", 209, <>
    {arrow(32,154,399,154,gray,true,1.5)}
    {path('M42 146V162',1.5)}
    {circle(106,154,4,red,red)}{circle(362,154,4,red,red)}
    {label(42,184,'0')}{label(106,133,'A')}{label(106,184,'20 mm')}
    {label(362,133,'D')}{label(362,184,'100 mm')}{label(391,139,'x',gray)}
    {path('M34 67L194 67',17,ink)}{path('M34 67L194 67',14,paper)}
    {path('M226 67L386 67',17,ink)}{path('M226 67L386 67',14,wash)}
    {[34,194,226,386].map(x=><g key={x}>{circle(x,67,5)}</g>)}
    {label(114,34,'Coupler 50 mm')}{label(306,34,'Output 50 mm')}
  </>),
  'example-2': drawing("Three specified tip positions",
    "The rocker tip must visit (70, 30), (20, 80) and (−10, 70) mm. Both axes use the same distance scale. No pivot or fitted arc is included.", 271, <>
    {arrow(34,230,388,230,gray,true,1.5)}{arrow(124,244,124,14,gray,true,1.5)}
    {path('M99 230V55H124 M124 30H174V230 M124 155H299V230',1,gray,'none','5 5')}
    {circle(99,55,4,red,red)}{circle(174,30,4,red,red)}{circle(299,155,4,red,red)}
    {label(90,43,'(−10,70)',ink,'end')}
    {label(187,35,'(20,80)',ink,'start')}{label(299,138,'(70,30)')}
    {label(142,252,'0')}{label(349,254,'x · mm',gray)}{label(140,60,'y',gray)}
  </>),
  'example-3': drawing("Two rocker reversals from the same base",
    "O is at the origin and D is 90 mm to its right. At either target the rocker tip lies 40 mm above the baseline. The target x coordinates are 60 mm and 120 mm. The two positions are alternatives.", 211, <>
    {path('M51 139H362',1.3,gray,'none','8 4')}
    {support(51,139)}{support(276,139)}
    {path('M201 139V39H351V139',1,gray,'none','5 4')}
    {path('M276 139L201 39',13,ink)}{path('M276 139L201 39',10,paper)}
    {path('M276 139L351 39',2,gray,'none','6 4')}
    {circle(51,139,5,paper,ink,1.9)}{circle(276,139,5,paper,ink,1.9)}{circle(201,39,5,paper,red,1.9)}{circle(351,39,5,paper,red,1.9)}
    {label(51,120,'O')}{label(296,144,'D')}
    {label(201,23,'(60,40)')}{label(351,23,'(120,40)')}
    {span(51,276,191,163,'90 mm')}
    {label(344,187,'mm',gray)}
  </>),
} satisfies Figures
