import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, label, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-3': drawing("Shear across a thin oil film",
    "A 0.020 m² upper plate moves right at 0.50 m/s under a 4.0 N drive after the bearing correction. The plate below is fixed. In the enlarged 0.25 mm oil gap the no-slip speed varies linearly.", 229, <>
    {rect(102,69,217,108,wash,wash)}
    {hatch(91,177,238,14)}
    {rect(102,48,217,21,paper,ink,3)}
    {arrow(319,58.5,399,58.5,red)}{label(358,43,'4.0 N',red)}
    {arrow(125,30,209,30,motion)}{label(225,35,'0.50 m/s',motion,'start')}
    {path('M169 176V70H275Z',1.2,gray,'none','4 4')}
    {[21,42,63,84].map(d=><g key={d}>{arrow(169,176-d,169+d,176-d,green,true,1.6)}</g>)}
    {path('M102 69H77M102 177H77M82 69V177',1,gray)}
    {path('M82 69l-3 9h6ZM82 177l-3 -9h6Z',1,gray,gray)}
    {label(73,128,'0.25 mm',ink,'end',15)}
    {label(183,213,'Wetted area 0.020 m²')}{label(369,213,'NTS',gray)}
  </>),
} satisfies Figures
