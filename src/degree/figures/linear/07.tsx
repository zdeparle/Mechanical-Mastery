import {drawing,label,path,circle,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Three edges from one vertex',
    'An axonometric view of the tetrahedron. From O the position vectors are A = (2, 0, 0), B = (1, 3, 0) and C = (0, 1, −4) cm. A separate triad shows the positive axes. The three edges have no marked orientation sign.',361,<>
    {path('M196 50L104.8 77.6L230.2 277.014L253 119Z',1.65,ink,wash)}
    {path('M104.8 77.6L253 119',1.7)}
    {path('M196 50L230.2 277.014',1.2,gray,'none','6 4')}
    {circle(196,50,4,ink,ink)}
    {label(193,30,'O')}
    {label(86,84,'A',inside)}{label(271,124,'B',inside)}{label(251,285,'C',inside)}
    <g transform="translate(338 212)">
      {arrow(0,0,-45.6,13.8,gray,true,1.25)}
      {arrow(0,0,34.2,18.4,gray,true,1.25)}
      {arrow(0,0,0,-52.154,gray,true,1.25)}
      {label(-55,35,'x',gray)}{label(49,30,'y',gray)}{label(16,-48,'z',gray)}
    </g>
    {label(216,319,'A (2, 0, 0)   B (1, 3, 0)',inside)}
    {label(216,344,'C (0, 1, −4)   ·  cm',inside)}
  </>),
  'problem-3':drawing('Image of the two coordinate directions',
    'From the origin, the first unit input maps to (1, 4) and the second to (3, 2). The two sides of the image parallelogram opposite these vectors are dashed. There is no signed area marked.',309,<>
    {axis(53,266,366,266)}{axis(108,284,108,10)}
    {path('M147 110L264 32L225 188',1.3,gray,'none','5 4')}
    {arrow(108,266,147,110,inside)}
    {arrow(108,266,225,188,red,true)}
    {label(133,87,'1',inside)}
    {label(241,195,'2',red)}
    {label(91,287,'O',gray)}
    {label(199,141,'(1, 4)',inside)}
    {path('M148 112L164 132',1.1,inside)}
    {label(272,223,'(3, 2)',red)}
    {label(384,271,'x',gray)}{label(86,24,'y',gray)}
  </>)
} satisfies Figures
