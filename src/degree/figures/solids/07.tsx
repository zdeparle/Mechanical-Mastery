import {drawing,label,path,rect,circle,span,axis,hatch,ink,gray,wash,red,inside,arrow,paper,type Figures} from '../Ink'

export default {
  'problem-3':drawing('Two rows on one interface',
    'Plan view of two aligned rows of connectors, one connector per row in each pitch s. The joint transfers a total of 72 N per millimeter of length. Each connector has a shear limit of 1.8 kN.',213,<>
    {rect(27,79,366,89,wash)}
    {axis(15,102,403,102)}{axis(15,145,403,145)}
    {circle(61,102,8,paper)}{circle(160,102,8,paper)}{circle(259,102,8,paper)}{circle(358,102,8,paper)}
    {circle(61,145,8,paper)}{circle(160,145,8,paper)}{circle(259,145,8,paper)}{circle(358,145,8,paper)}
    {span(160,259,43,91,'Pitch s')}
    {path('M110.5 68V178M209.5 68V178',1,inside,'none','5 4')}
    {arrow(42,60,126,60,red)}
    {label(34,42,'72 N/mm',red,'start',15)}
    {label(210,203,'Limit per connector 1.8 kN',gray)}
  </>),
  'example-1':drawing('A line above the neutral axis',
    'End view of a 50 mm wide, 120 mm deep rectangular beam. A second horizontal line marks the level 30 mm above the neutral axis where a shear reading is wanted. The specified shear magnitude is 8 kN.',316,<>
    {rect(135,38,100,240,wash,ink)}
    {axis(95,158,330,158)}
    {path('M125 98H246',2.3,inside)}
    {path('M245 98H343M315 98V158M311 106L315 98L319 106M311 150L315 158L319 150',1,gray)}
    {label(355,135,'30 mm',inside)}
    {path('M130 38H63M130 278H63M72 38V278M68 48L72 38L76 48M68 268L72 278L76 268',1,gray)}
    <g transform="translate(72 158) rotate(-90)">{label(0,5,'120 mm')}</g>
    {span(135,235,299,284,'50 mm')}
    {label(316,196,'Neutral axis',gray)}
    {path('M279 159V175H307',1,gray)}
  </>),
  'example-2':drawing('One pitch along the seam',
    'Over the same 80 mm interval the flow decreases linearly from 52 to 28 N/mm. Two parallel rows each contribute one connector, marked in the center of the interval. Neighboring connectors lie outside it.',268,<>
    {rect(19,127,381,84,wash,ink,2)}
    {axis(18,150,400,150)}{axis(18,188,400,188)}
    {[42,210,378].flatMap(x=>[150,188].map(y=><g key={x+'-'+y}>{circle(x,y,8)}{circle(x,y,3,ink)}</g>))}
    {path('M126 38V216M294 74V216',1.4,inside,'none','9 4 2 4')}
    {path('M126 111V33L294 69V111Z',1.7,red,'none')}
    {label(126,23,'52 N/mm',red)}{label(319,55,'28 N/mm',red)}
    {label(71,105,'Flow',red)}
    {span(126,294,251,218,'80 mm')}
  </>),
  'example-3':drawing('A horizontal strip in a round beam',
    'A circular cross section has radius 20 mm. A horizontal chord spans the local width b at a trial height y above the center. The area above that chord is shaded and the centroidal axis stays at the center. No threshold location is indicated.',297,<>
    {circle(194,148,119)}
    {path('M90.94298 88.5A119 119 0 0 1 297.05702 88.5Z',1.5,ink,wash)}
    {path('M90.94298 88.5H297.05702',2.25,inside)}
    {axis(39,148,352,148)}
    {path('M194 148L109.85 232.15M113 221L109.85 232.15L121 229',1.2,gray)}
    {circle(194,148,3,ink)}
    {label(198,213,'R = 20 mm')}
    {path('M301 88.5H363M339 88.5V148M335 96L339 88.5L343 96M335 140L339 148L343 140',1,gray)}
    {label(360,124,'y',inside)}
    {label(194,78,'b',inside)}
    {label(350,236,'Trial',gray)}{label(350,260,'height',gray)}
  </>),
  assignment:drawing('Flanges joined to a centered web',
    'A uniform I section has two 60 by 10 mm flanges and a single centered 10 mm web. Clear height between the flanges is 80 mm. The two interfaces are marked. Connector holes are omitted.',317,<>
    {rect(123,45,144,24,wash,ink)}
    {rect(123,261,144,24,wash,ink)}
    {hatch(183,69,24,192)}
    {path('M182 69H208M182 261H208',2.25,inside)}
    {axis(195,41,195,303)}
    {span(123,267,29,38,'60 mm')}
    {path('M274 69H334M274 261H334M325 69V261M321 78L325 69L329 78M321 252L325 261L329 252',1,gray)}
    {label(358,171,'80 mm')}
    {path('M115 45H60M115 69H60M92 45V69M89 52L92 45L95 52M89 62L92 69L95 62',1,gray)}
    {label(43,63,'10 mm')}
    {path('M183 170H134L106 192H68',1,gray)}
    {label(99,214,'10 mm web')}
  </>)
} satisfies Figures
