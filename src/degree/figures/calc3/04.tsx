import {drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'problem-3':drawing('The specified approach in the xy-plane',
    'The graph y = 3x² is shown on both sides of the origin, with equal x and y scales. The small open circle marks the point at which the expression has no defined value. No height values of the correction are plotted.',254,<>
    {arrow(23,204,397,204,gray,true,1.35)}{arrow(210,231,210,16,gray,true,1.35)}
    {path('M110 54Q210 354 310 54',2.3,inside)}
    {path('M110 204V54H210M310 204V54H210',1,gray,'none','4 4')}
    {circle(210,204,5,paper,inside,2.1)}
    {label(231,23,'y',gray)}{label(395,226,'x',gray)}
    {label(182,48,'0.75',gray)}
    {label(110,228,'−0.5')}{label(310,228,'0.5')}
    {label(348,128,'y = 3x²',inside)}
  </>),
  assignment:drawing('Probe location on the inspection patch',
    'Top view in millimeters. The inspection rectangle extends 50 mm in each direction from the y-axis and 30 mm from the x-axis. The probe starts at (30, −15). A separate enlarged view shows the rightward 1 mm and downward 2 mm increments.',371,<>
    {rect(50,34,320,192,wash)}
    {axis(28,130,397,130)}{axis(210,12,210,243)}
    {label(398,152,'x',gray)}{label(196,24,'y',gray)}
    {path('M306 130V178H210',1,gray,'none','4 4')}
    {circle(306,178,4,red,red)}
    {label(298,207,'(30, −15)',red)}
    {label(76,119,'−50')}{label(350,119,'50')}
    {label(230,25,'30')}{label(238,249,'−30')}
    {path('M29 255H391',1,gray)}
    {label(49,293,'Move (mm)',ink,'start')}
    {label(49,327,'Enlarged',gray,'start')}
    {circle(202,279,3,red,red)}
    {path('M202 279H236V347',1,gray,'none','5 4')}
    {arrow(202,279,236,347,motion)}
    {label(218,275,'+1',motion)}{label(259,325,'−2',motion)}
  </>)
} satisfies Figures
