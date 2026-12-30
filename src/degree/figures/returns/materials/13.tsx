import {drawing,arrow,label,path,rect,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Bonded materials in a continuous bar",
    "The two materials extend over the full length. In this illustrative equal-depth section A takes 40% of the area. Arrows indicate axial loading.",187,<>
    {rect(81,37,258,44)}{rect(81,81,258,66,paper)}
    {path('M81 81H339',2,red)}{path('M81 37V147 M339 37V147',4)}
    {label(210,65,'A, 40% area, 150 GPa')}{label(210,121,'other, 10 GPa')}
    {arrow(79,92,17,92)}{arrow(341,92,403,92)}
    {label(210,176,'common length')}
  </>),
  b:drawing("Bonded strips under tensile load",
    "Two strips of equal area lie side by side along the tensile direction. Their elastic moduli are 20 GPa and 80 GPa. Arrows show the combined load only.",163,<>
    {rect(82,17,256,48,wash)}{rect(82,65,256,48,paper)}
    {path('M82 17V113 M338 17V113',4)}{arrow(80,65,18,65)}{arrow(340,65,402,65)}
    {label(210,48,'20 GPa')}{label(210,96,'80 GPa')}
    {label(210,146,'equal-area strips')}
  </>)
} satisfies PairDrawings
