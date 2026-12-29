import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("The span between machine grips",
    "The active 200 mm bar lies between bonded ends inside the grips. The machine measures across both grips while the bar length excludes the joints. Axial tension is 6 kN.",214,<>
    {rect(52,89,316,22)}
    {[52,338].map(x=><g key={x}>{hatch(x,65,30,21)}{hatch(x,114,30,21)}{rect(x,86,30,3,inside,inside)}{rect(x,111,30,3,inside,inside)}</g>)}
    {axis(24,100,394,100)}
    {arrow(51,100,7,100)}{arrow(369,100,413,100)}
    {label(29,86,'6 kN',red)}{label(391,86,'6 kN',red)}
    {span(82,338,42,62,'Active length 200 mm')}
    {span(52,368,178,139,'Grip change 0.160 mm')}
    {label(210,130,'A = 50 mm²')}
    {label(210,202,'Joint lengths schematic',gray,'middle',14)}
  </>),
  'example-3':drawing("Two gauges on opposite faces",
    "The upper and lower gauges cover the same 80 mm interval on a strip 10.0 mm deep. One extends by 20.8 μm and the other by 11.2 μm. The centerline is drawn without assuming the line of pull.",225,<>
    {path('M43 85H349L342 95L349 105L342 115L349 125H43L50 115L43 105L50 95Z',1.6,ink,wash)}
    {axis(29,105,363,105)}
    {[85,125].map(y=><g key={y}>
      {path(`M79 ${y}H319`,3,inside)}
      {[79,319].map(x=><g key={x}>{circle(x,y,3,inside,inside)}</g>)}
    </g>)}
    {span(79,319,32,78,'80 mm')}
    {label(199,75,'20.8 μm',inside)}{label(199,147,'11.2 μm',inside)}
    {path('M353 85H381 M353 125H381 M375 85V125 M372 92L375 85L378 92 M372 118L375 125L378 118',1,gray)}
    <g transform="translate(398 105) rotate(-90)">{label(0,0,'10.0 mm')}</g>
    {label(210,184,'Tension 4800 N · A = 120 mm²',red)}
    {label(210,210,'Gauge placement schematic',gray,'middle',14)}
  </>),
} satisfies Figures
