import {drawing,arrow,circle,label,path,rect,span,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("A transverse scan line",
  "The stationary 600 × 400 mm facsimile is seen from above. A line across the short dimension contains 4,000 samples. The head advances along X at 50 mm/s. The highlighted line represents a single trigger, with no writer schedule shown.",264,<>
    {rect(47,51,255,170,paper)}
    {span(47,302,32,48,'600 mm')}
    <g transform="translate(0 272) rotate(-90)">
      {span(51,221,32,44,'400 mm')}
    </g>
    {rect(125,51,12,170,wash,inside)}
    {path('M131 51 V221',2,inside)}
    {[63,77,91,105,167,181,195,209].map(y=><g key={y}>{circle(131,y,2.6,paper,inside,1.2)}</g>)}
    {arrow(153,95,268,95,motion)}
    {label(210,83,'50 mm/s',motion,'middle',17)}
    {label(281,100,'X',motion)}
    {path('M137 136 H399',1.1,inside)}
    {label(360,128,'4,000',inside,'middle',17)}
    {label(360,157,'samples',inside)}
    {label(174,248,'one scan line',ink,'middle',17)}
  </>)
