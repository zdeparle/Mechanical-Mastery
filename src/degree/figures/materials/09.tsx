import {drawing,label,path,rect,span,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Centered crack in a wide plate',
    'View normal to a wide plate. A horizontal through crack is centered on the plate axis. Its total tip-to-tip length is 2.00 mm. The remote vertical stress is 100 MPa in tension. The crack is enlarged relative to the plate.',301,<>
    {rect(57,74,306,153,wash)}
    {[82,146,210,274,338].map(x=><g key={x}>
      {arrow(x,74,x,39,red)}{arrow(x,227,x,262,red)}
    </g>)}
    {axis(210,78,210,220)}
    {path('M130 165Q210 156 290 165Q210 174 130 165Z',1.75,ink,paper)}
    {span(130,290,125,158,'2.00 mm')}
    {label(210,25,'100 MPa',red)}
    {label(210,288,'Crack enlarged · NTS',gray)}
  </>),
  'problem-1':drawing('A crack measured from the free edge',
    'The crack starts at the left edge and extends 2.00 mm into the material. Vertical tensile stress of 120 MPa opens the crack. Crack size and opening are exaggerated with respect to the plate.',291,<>
    {path('M70 161V68H351V223H70V169L217 165Z',1.8,ink,wash)}
    {[103,177,251,325].map(x=><g key={x}>
      {arrow(x,68,x,36,red)}{arrow(x,223,x,255,red)}
    </g>)}
    {span(70,217,122,157,'2.00 mm')}
    {label(212,22,'120 MPa',red)}
    {label(211,282,'Opening enlarged · NTS',gray)}
    {path('M217 165L249 190H272',1.2,inside)}
    {label(297,195,'Tip',inside)}
  </>),
  'problem-3':drawing('Material ahead of the crack',
    'An illustrative edge crack ends at the left boundary of a large disturbed region. From the crack tip to the opposite free edge is the remaining ligament. Its extent is comparable to the nonlinear region. Neither length has been measured here.',244,<>
    {path('M54 102V24H365V190H54V110L188 106Z',1.8,ink,wash)}
    {path('M188 106C214 32 329 40 335 94C346 159 215 181 188 106Z',1.7,inside,paper,'6 4')}
    {label(259,98,'Nonlinear',inside)}{label(259,121,'zone',inside)}
    {path('M188 112V198M366 196V198',1,gray)}
    {span(188,365,227,199,'Ligament')}
    {label(91,225,'NTS',gray)}
  </>)
} satisfies Figures
