import {drawing, paper, wash, red, gray, motion, path, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("A marked fiber in a turning shaft",
    "End view of one surface fiber under a transverse load fixed in the frame. The shaft turns at 900 rpm about its own center. The arrow shows one possible spin direction. The steady load does not rotate with the shaft.", 217, <>
    {circle(177,117,70,wash)}{circle(177,117,8,paper)}
    {axis(85,117,282,117)}{axis(177,31,177,205)}
    {arrow(177,11,177,47,red)}
    {label(201,29,'Fixed load',red,'start')}
    {circle(226.5,67.5,5,red,red)}
    {path('M233 67L266 54H353',1,gray)}
    {label(319,81,'Fiber',red)}
    {path('M98 94A82 82 0 0 0 155 196',1.6,motion,'none','6 4')}
    {arrow(152,195,163,198,motion)}
    {label(56,64,'900 rpm',motion)}{label(369,192,'NTS',gray)}
  </>),
} satisfies Figures
