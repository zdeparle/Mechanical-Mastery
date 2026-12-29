import {drawing, red, gray, path, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Alternating force over two periods",
    "In each period the force is +8 N for the first half and −8 N for the second half. The drawing shows two complete periods on the same time axis.", 210, <>
    {arrow(52,104,403,104,gray,true,1.4)}
    {arrow(81,177,81,19,gray,true,1.4)}
    {path('M81 45H156V163H231V45H306V163H381',2.5,red)}
    {path('M81 163H156M81 45H156M381 104V163',1,gray,'none','4 4')}
    {label(67,51,'+8 N',red,'end')}{label(67,169,'−8 N',red,'end')}
    {label(81,194,'0')}{label(156,194,'T/2')}{label(231,194,'T')}{label(381,194,'2T')}
  </>),
} satisfies Figures
