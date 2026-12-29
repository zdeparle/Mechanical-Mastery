import {drawing, paper, red, gray, path, circle, label, arrow, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("A tangent and a chord start here",
    "For the dimensionless residual x² − 5, marks identify the trial abscissas x = 2 and x = 3. The first is also the starting point for Newton’s method. The curve is the residual itself. No trial line is shown.", 220, <>
    {arrow(61,137,396,137,gray,true,1.4)}
    {arrow(61,191,61,13,gray,true,1.4)}
    {path('M104 198Q216 134 328 6',2.2)}
    {path('M160 137V162 M300 137V37',1.25,gray,'none','5 4')}
    {circle(160,162,4.1,red,red)}{circle(300,37,4.1,red,red)}
    {label(160,187,'2')}{label(300,163,'3')}{label(380,161,'x',gray)}
    {label(147,48,'x² − 5')}
    {label(49,143,'0',gray,'end')}
  </>),
  'assignment': drawing("A trial joint above two fixed pivots",
    "Two bars must each be 5 cm long. Their pivots at (0, 0) and (6, 0) cm are fixed. The trial joint at (4, 3) cm lies above the baseline. Dashed lines show trial distances only. The final joint must have positive y.", 244, <>
    {arrow(55,165,393,165,gray,true,1.5)}
    {arrow(55,165,55,21,gray,true,1.5)}
    {path('M55 165L247 21L343 165',1.8,gray,'none','6 5')}
    {path('M247 21V165',1,gray,'none','3 5')}
    {support(55,165)}{support(343,165)}
    {circle(247,21,4.4,paper,red,2)}
    {label(267,28,'Trial (4, 3)',red,'start')}
    {label(58,218,'(0, 0)')}{label(342,218,'(6, 0)')}
    {label(26,33,'y',gray)}{label(391,189,'x',gray)}
    {label(205,186,'Target 5 cm each')}
    {label(205,226,'Coordinates in cm',gray)}
  </>),
} satisfies Figures
