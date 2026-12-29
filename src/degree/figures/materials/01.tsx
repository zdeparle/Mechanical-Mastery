import {drawing,label,path,rect,span,axis,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('An axially loaded tie',
    'A uniform tie of unknown area A spans 450 mm before loading. Equal opposite axial pulls of 12 kN act outward. A dashed line beside the right end marks the permitted change of separation of 0.250 mm, enlarged for clarity.',245,<>
    {rect(98,103,212,41,wash)}
    {axis(16,123.5,404,123.5)}
    {arrow(98,123.5,26,123.5,red)}{arrow(310,123.5,382,123.5,red)}
    {label(60,99,'12 kN',red)}{label(348,99,'12 kN',red)}
    {span(98,310,55,95,'450 mm')}
    {path('M335 109V183M310 151V183',1.3,motion,'none','5 4')}
    {path('M272 176H310M335 176H376M301 173L310 176L301 179M344 173L335 176L344 179',1.15,gray)}
    {label(321,204,'0.250 mm',motion)}
    {label(222,233,'Extension limit enlarged',gray)}
    {label(201,93,'Area A')}
  </>),
  'example-3':drawing('Cut direction in rolled stock',
    'The rolling direction is horizontal across the original sheet. The tie runs across that direction, with an axial pull of 10.0 kN at both ends. Its cross-sectional area is 70 mm². The outline on the sheet indicates its orientation before cutting.',286,<>
    {rect(47,26,326,225,wash)}
    {[55,85,115,145,175,205,235].map(y=><g key={y}>{path('M55 '+y+'h310',.7,gray,'none','12 4')}</g>)}
    {rect(272,51,47,174,paper,ink)}
    {arrow(295.5,51,295.5,8,red)}{arrow(295.5,225,295.5,268,red)}
    {label(322,20,'10.0 kN',red,'start')}
    {label(322,277,'10.0 kN',red,'start')}
    {arrow(79,115,221,115,ink,true,1.8)}
    {label(151,104,'Rolling direction')}
    {path('M208 184H295V157',1.1,inside)}
    {label(195,193,'70 mm²',inside,'end')}
    {label(296,145,'Tie')}
  </>)
} satisfies Figures
