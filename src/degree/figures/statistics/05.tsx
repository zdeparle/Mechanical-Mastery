import {drawing, ink, paper, wash, red, gray, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("A triangular region of nonzero density",
    "In the unit square, the interior below the diagonal y = x is the support 0 < y < x < 1. Density is 2 there. A vertical reference at x = 0.5 and a horizontal mark at y = 0.25 locate the conditioning value and test level.", 256, <>
    {rect(114,34,176,176,paper,gray)}
    {path('M114 210L290 34V210Z',1.7,ink,wash)}
    {arrow(114,210,348,210,gray,true,1.3)}
    {arrow(114,210,114,11,gray,true,1.3)}
    {path('M202 34V210M114 166H290',1.55,red,'none','5 4')}
    {label(100,216,'0',ink,'end')}{label(100,39,'1',ink,'end')}
    {label(290,234,'1')}{label(348,234,'x',gray)}{label(82,22,'y',gray)}
    {label(202,234,'0.5',red)}{label(102,171,'0.25',red,'end')}
    {label(160,85,'y = x')}
    {label(267,131,'2')}
  </>),
} satisfies Figures
