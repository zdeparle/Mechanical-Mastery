import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Quarter bridge, lower active arm",
    "The 5 V excitation is positive at the upper rail. Only the lower left arm contains the active gauge. Equal passive resistances occupy the other three arms. Output is the voltage at the left midpoint minus that at the right midpoint.", 225, <>
    {path('M55 35H286V199H55ZM134 35V199M134 117H182M240 117H286',1.6,ink)}
    {circle(55,117,22)}
    {path('M50 109h10m-5 -5v10m-5 12h10',2,red)}
    {circle(134,35,3.1,ink,ink)}{circle(134,199,3.1,ink,ink)}{circle(134,117,3.1,ink,ink)}{circle(286,117,3.1,ink,ink)}
    {circle(182,117,4,paper,ink)}{circle(240,117,4,paper,ink)}
    {rect(125,55,18,42,wash,ink)}
    {rect(125,137,18,42,paper,red)}
    {rect(277,55,18,42,wash,ink)}
    {rect(277,137,18,42,wash,ink)}
    {label(154,81,'R',ink,'start')}
    {label(154,163,'Active',red,'start')}
    {label(306,81,'R',ink,'start')}{label(306,163,'R',ink,'start')}
    {label(198,122,'+',red)}{label(224,122,'−',red)}
    {label(210,23,'5 V excitation')}
    {label(349,117,'L − R')}
  </>),
  'example-3': drawing("Two grids on a shaft surface",
    "The tangent plane is shown flat. Positive angle runs counterclockwise from the horizontal shaft axis toward the positive circumferential axis. The rising diagonal at +45° reads −120 με. The falling diagonal at −45° reads +180 με. The shaft diameter is 20 mm.", 247, <>
    {rect(45,47,227,156,wash,ink,6)}
    {arrow(65,125,292,125,gray,true,1.3)}
    {arrow(156,191,156,33,gray,true,1.3)}
    {label(156,23,'Circumferential',gray)}
    {label(308,131,'Axis',gray,'start')}
    {[45,-45].map(a=><g key={a} transform={'translate(156 125) rotate(' +a+')'}>
     {rect(-75,-10,150,20,paper,a<0?red:ink,2)}
     {path('M-73 -5H69V-2H-69V2H69V5H-73',1.1,a<0?red:ink)}
    </g>)}
    {path('M212 69H281M212 181H281',1,gray)}
    {label(337,63,'+45°',red)}{label(337,84,'−120 με',red)}
    {label(337,180,'−45°')}{label(337,201,'+180 με')}
    {label(163,233,'Shaft Ø20 mm')}
  </>),
  'problem-2': drawing("Quarter bridge, upper active arm",
    "Fixed excitation is positive at the top rail. The active gauge occupies the upper left arm. All four resistances start nominally equal. The output is measured between the left and right midpoints, left positive.", 225, <>
    {path('M55 35H286V199H55ZM134 35V199M134 117H182M240 117H286',1.6,ink)}
    {circle(55,117,22)}
    {path('M50 109h10m-5 -5v10m-5 12h10',2,red)}
    {circle(134,35,3.1,ink,ink)}{circle(134,199,3.1,ink,ink)}{circle(134,117,3.1,ink,ink)}{circle(286,117,3.1,ink,ink)}
    {circle(182,117,4,paper,ink)}{circle(240,117,4,paper,ink)}
    {rect(125,55,18,42,paper,red)}
    {rect(125,137,18,42,wash,ink)}
    {rect(277,55,18,42,wash,ink)}
    {rect(277,137,18,42,wash,ink)}
    {label(154,81,'Active',red,'start')}
    {label(154,163,'R',ink,'start')}
    {label(306,81,'R',ink,'start')}{label(306,163,'R',ink,'start')}
    {label(198,122,'+',red)}{label(224,122,'−',red)}
    {label(210,23,'Fixed excitation')}
    {label(349,117,'L − R')}
  </>),
} satisfies Figures
