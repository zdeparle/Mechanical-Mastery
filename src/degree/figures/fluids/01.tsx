import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, label, arrow, hatch, type Figures} from '../Ink'

export default {
  'problem-4':drawing('Two gaps at the same slide speed',
    'The top plates move to the right at the same speed U over stationary lower surfaces. The two liquid layers have heights h and h/2. The plate area and liquid are unchanged.',198,<>
    {rect(22,72,148,86,wash,gray)}{rect(224,115,148,43,wash,gray)}
    {hatch(22,158,148,12)}{hatch(224,158,148,12)}
    {rect(22,61,148,11,paper)}{rect(224,104,148,11,paper)}
    {arrow(48,42,144,42,motion)}{arrow(250,85,346,85,motion)}
    {label(96,29,'U',motion)}{label(298,72,'U',motion)}
    {path('M170 72H202M170 158H202M195 72V158M372 115H406M372 158H406M397 115V158',1,gray)}
    {label(195,119,'h')}{label(397,142,'h/2')}
    {label(96,190,'Fixed',gray,'middle',14)}{label(298,190,'Fixed',gray,'middle',14)}
  </>),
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
