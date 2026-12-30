import {drawing,label,path,rect,circle,span,axis,hatch,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'problem-1':drawing('One-sided clearance in an offset bore',
    'End view of a pin displaced to the right inside a bore. The pin axis P is 0.028 mm to the right of bore axis O. At the limiting sizes the bore diameter is 8.10 mm and the pin diameter is 8.02 mm. Both gaps are enlarged.',254,<>
    {circle(149,127,103,paper,ink,2)}
    {circle(169,127,75,wash,ink,1.8)}
    {axis(25,127,271,127)}{axis(149,10,149,245)}{axis(169,32,169,224)}
    {circle(149,127,2,ink)}{circle(169,127,2,ink)}
    {label(133,116,'O')}{label(185,116,'P')}
    {path('M230 63L270 27H385M233 88L273 71H385M248 128L287 155H385M159 157L234 218H387',1,gray)}
    {label(282,20,'Bore ⌀8.10',ink,'start',15)}
    {label(282,64,'Pin ⌀8.02',ink,'start',15)}
    {label(292,149,'Near gap',inside,'start',15)}
    {label(279,210,'OP = 0.028',inside,'start',15)}
    {label(305,244,'mm · gaps enlarged',gray,'middle',14)}
  </>),
  'example-2':drawing('Head radius and driver envelope',
    'The head and the straight driver share a vertical axis. Viewed from above, the head radius is 6 mm, the driver needs 8.5 mm and the nearby wall is 9.5 mm from the axis. The additional clearance is left for the check.',315,<>
    {circle(184,163,119,wash)}
    {circle(184,163,84,paper)}
    {path('M143 163L163.5 127.49H204.5L225 163L204.5 198.51H163.5Z',1.5,ink,wash)}
    {axis(40,163,335,163)}
    {axis(184,29,184,297)}
    {hatch(317,42,16,239)}
    {span(184,317,29,42,'9.5 mm')}
    {path('M125 103L79 56H29M103 250L69 289H42',1,gray)}
    {label(64,39,'Head R6')}
    {label(57,307,'Tool R8.5',ink,'middle',15)}
    {label(376,104,'Wall')}
    {label(278,303,'Millimeters',gray)}
  </>),
  assignment:drawing('Registration and motion at separate heights',
    'Two plan views retain the same axes. The upper one shows a 90 by 60 mm base seating at the left and front, with a fixed pin centered at (25, 30) mm. The lower plan at monitor height shows the pivot at (20, 30) mm and a vertical wall at x = 85 mm. The poses at −30 and +45 degrees are shown without determining the minimum gap.',422,<>
    {rect(58,25,225,150,paper,ink)}
    {hatch(46,55,12,91)}{hatch(77,175,183,12)}
    {axis(58,100,284,100)}
    {circle(120.5,100,10,wash)}{axis(120.5,74,120.5,126)}
    {label(171,145,'Pin (25, 30)')}
    {label(346,75,'Plate')}
    {label(346,100,'90 × 60',gray)}
    {label(39,179,'O')}
    {path('M28 201H392',1,gray)}
    {hatch(270.5,211,13,203)}
    {axis(58,325,270.5,325)}
    {[30,-45].map(a=><g key={a} transform={'translate(108 325) rotate('+a+')'}>
      {path('M0 0H140',6,ink)}
      {circle(140,0,17.5,wash)}
      {circle(140,0,2.5,ink)}
    </g>)}
    {circle(108,325,8,wash)}
    {label(348,299,'Wall')}{label(348,324,'x = 85',gray)}
    {label(114,241,'At arm height')}
    {label(88,266,'Pivot (20, 30)',gray)}
  </>)
} satisfies Figures
