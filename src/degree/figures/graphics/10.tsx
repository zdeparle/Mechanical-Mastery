import {drawing,label,path,rect,circle,span,axis,hatch,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('One passage with a concentric recess',
    'A full section through a 10 mm plate shows a 12 mm diameter recess to depth 5 mm, concentric with a diameter 6 mm through passage. The hatched region is the material after the cut.',245,<>
    {hatch(51,59,300,120,10)}
    {path('M129 57H273V119H237V181H165V119H129Z',1.7,paper,paper)}
    {path('M51 59H129V119H165V179H51M351 59H273V119H237V179H351',1.75)}
    {axis(201,44,201,213)}
    {span(129,273,34,52,'Ø12 mm')}{span(165,237,226,187,'Ø6 mm')}
    {path('M284 119H397M355 59H397M390 59V119M386 69L390 59L394 69M386 109L390 119L394 109M45 59H17M45 179H17M26 59V179M22 69L26 59L30 69M22 169L26 179L30 169',1,gray)}
    <g transform="translate(390 89) rotate(-90)">{label(0,5,'5 mm')}</g>
    <g transform="translate(26 119) rotate(-90)">{label(0,5,'10 mm')}</g>
  </>),
  'example-3':drawing('A corner before and after rounding',
    'In the first plan a square corner identifies the two straight locating sides. The revision rounds that corner away. The same slot is shown in both views. No replacement sketch references are supplied.',203,<>
    {rect(26,32,156,127,wash,ink)}
    {path('M237 159V102A70 70 0 0 1 307 32H393V159Z',1.6,ink,wash)}
    {[0,211].map(dx=><g key={dx}>
      {rect(70+dx,87,87,32,paper,ink,16)}
      {axis(59+dx,103,169+dx,103)}
      {axis(86+dx,78,86+dx,128)}{axis(141+dx,78,141+dx,128)}
    </g>)}
    {circle(26,32,4,red,red)}
    {label(104,187,'Original')}{label(314,187,'Revised')}
  </>),
  'problem-1':drawing('One blind cut before and after an edit',
    'The first plate has thickness 8 mm. In the revised section the plate is 14 mm thick. In both cases the cut starts from the same top level. A separate depth gauge indicates the fixed 9 mm cut distance. Both blanks are shown before cutting.',269,<>
    {hatch(37,58,130,88,10)}
    {hatch(252,58,130,154,10)}
    {axis(19,58,401,58)}
    {path('M210 58V157H244M206 68L210 58L214 68M206 147L210 157L214 147',1.15,inside)}
    {label(210,116,'9 mm',inside)}
    {label(100,33,'Original')}{label(318,33,'Revised')}
    {label(101,174,'8 mm')}{label(318,241,'14 mm')}
  </>)
} satisfies Figures
