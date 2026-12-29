import {drawing,label,path,circle,axis,arrow,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('A triangular region in the unit square',
    'The shaded triangle lies above the diagonal y = x in the unit square. Its left side is x = 0 and its top is y = 1. The vertical sample strip extends from the diagonal to y = 1.',276,<>
    {path('M95 43H284V232H95Z',1.15,gray,'none','5 4')}
    {path('M95 43H284L95 232Z',1.8,ink,wash)}
    {path('M176 43H184V143L176 151Z',1.4,inside,paper)}
    {arrow(95,232,357,232,gray,true,1.2)}{arrow(95,232,95,15,gray,true,1.2)}
    {label(371,237,'x',gray)}{label(75,22,'y',gray)}
    {label(73,49,'1')}{label(284,254,'1')}
    {label(177,27,'x',inside)}
    {label(223,154,'y = x')}
    {label(76,250,'0')}
  </>),
  'problem-2':drawing('The region between two curves',
    'Both axes run from zero to one at the same scale. The straight line y = x and the parabola y = x² enclose a shaded region. A horizontal test line passes through it. Its intersections have no assigned coordinates.',278,<>
    {path('M90 232L285 37Q187.5 232 90 232Z',2.1,ink,wash)}
    {path('M90 37H285V232',1,gray,'none','5 4')}
    {arrow(90,232,338,232,gray,true,1.2)}{arrow(90,232,90,14,gray,true,1.2)}
    {label(352,237,'x',gray)}{label(36,32,'y',gray)}
    {label(71,42,'1')}{label(285,256,'1')}
    {label(164,117,'y = x')}
    {label(321,184,'y = x²')}
    {path('M90 155H326',1.45,inside,'none','6 4')}
    {label(336,160,'y',inside,'start')}
    {label(73,255,'0')}
  </>),
  assignment:drawing('Plan of the annular heater',
    'An annular sector centered at O runs from radius 20 to 60 mm and between angles −π/3 and +π/3 measured from the positive x-axis. The heater occupies only the shaded sector.',331,<>
    {path('M137.5 57.087A135 135 0 0 1 137.5 290.913L92.5 212.971A45 45 0 0 0 92.5 135.029Z',1.8,ink,wash)}
    {axis(38,174,339,174)}
    {path('M70 174L92.5 135.029M70 174L92.5 212.971',1,gray,'none','5 4')}
    {circle(70,174,3,ink)}{label(53,195,'O')}
    {label(146,39,'+π/3')}{label(146,315,'−π/3')}
    {path('M186.913 106.5H259L294 74H316M108.971 196.5L210 255H292',1.15,inside)}
    {label(325,60,'60 mm',inside)}{label(326,261,'20 mm',inside)}
    {label(353,179,'x',gray)}
  </>)
} satisfies Figures
