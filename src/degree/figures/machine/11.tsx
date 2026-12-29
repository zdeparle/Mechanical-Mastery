import {drawing,arrow,axis,circle,hatch,hub,label,path,rect,span,support,gray,ink,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Side and end views of a belt pulley",
    "The pulley is midway between bearings A and B on a 300 mm span. End view shows two downward belt forces tangent to a 60 mm radius pulley. One strand carries 900 N, the other 300 N.",257,<>
    {label(119,27,'Side',gray)}{label(327,19,'End',gray)}
    {rect(15,104,211,13)}
    {hatch(101,72,38,32)}{hatch(101,117,38,32)}
    {axis(8,110.5,234,110.5)}
    {support(30,117)}{support(210,117,true)}
    {label(30,167,'A')}{label(210,167,'B')}
    {span(30,210,211,172,'300 mm')}
    {path('M242 37V223',1,gray,'none','3 4')}
    {hub(326,101,47)}
    {path('M279 101A47 47 0 0 1 373 101',3)}
    {path('M326 101L359.2 67.8 M350 71L359.2 67.8L356 77 M359.2 67.8L369 47H351',1.25)}
    {label(327,44,'60 mm')}
    {arrow(279,101,279,194)}{arrow(373,101,373,161)}
    {label(279,216,'900 N',red)}{label(373,183,'300 N',red)}
    {label(210,246,'Schematic views · NTS',gray,'middle',14)}
  </>),
  'example-3':drawing("Two transverse planes on one shaft",
    "Both views share the same axial scale between supports 400 mm apart. In side view a downward force of 900 N acts 100 mm from A. In plan view a transverse horizontal force of 1200 N acts 300 mm from A. Both pass through the axis.",325,<>
    {[80,211].map(y=><g key={y}>
      {rect(29,y-6,362,12)}
      {[130,290].map(x=><g key={x}>
        {hatch(x-7,y-24,14,18)}{hatch(x-7,y+6,14,18)}
      </g>)}
      {axis(18,y,402,y)}{support(50,y+6)}{support(370,y+6,true)}
    </g>)}
    {label(22,26,'Side',gray,'start')}{label(22,192,'Plan',gray,'start')}
    {arrow(130,12,130,78)}{label(146,33,'900 N',red,'start')}
    {arrow(290,143,290,209)}{label(306,164,'1200 N',red,'start')}
    {path('M130 110V181 M290 110V136 M290 238V254',1,gray,'none','3 4')}
    {label(24,110,'A')}{label(397,110,'B')}
    {label(24,241,'A')}{label(397,241,'B')}
    {span(50,130,148,123,'100 mm')}{span(50,290,270,249,'300 mm')}
    {span(50,370,307,254,'400 mm')}
  </>),
  'problem-2':drawing("Fixed load and a moving material point",
    "The side view shows a steady downward load at midspan and a shaft transmitting torque. The end view follows one surface point through a half-turn while the transverse load direction stays fixed in space.",231,<>
    {path('M19 102H230L224 112L230 122H19L25 112Z',1.6,ink,wash)}
    {axis(9,112,238,112)}
    {arrow(125,36,125,100)}{label(125,24,'Fixed load',red)}
    {path('M69 92A10 29 0 1 1 69 132',2,red)}
    {arrow(75,139,68,131)}{label(100,166,'Torque',red)}
    {circle(326,112,53,wash)}
    {axis(261,112,391,112)}{axis(326,46,326,178)}
    {circle(326,59,4.5,inside,inside)}{circle(326,165,4.5,paper,inside)}
    {path('M339 44A69 69 0 0 1 339 180',2,motion,'none','5 4')}
    {arrow(349,178,339,180,motion)}
    {label(326,28,'Same point',inside)}
    {label(326,205,'Half-turn',motion)}
    {label(125,205,'Side view',gray)}
  </>),
  'assignment':drawing("Gear section on the driven span",
    "The shaft has a 240 mm bearing span and a centered gear carrying a transverse force of 1600 N. A steady 28 N·m acts on the left segment. A short dotted line beside the gear marks the left limit at midspan. Its offset is exaggerated.",268,<>
    {rect(28,107,364,20)}{hatch(181,57,58,50)}{hatch(181,127,58,50)}
    {path('M176 57V50H244V57Z M176 177V184H244V177Z',1.45,ink,wash)}
    {axis(14,117,404,117)}
    {support(42,127)}{support(378,127,true)}
    {arrow(210,9,210,49)}{label(222,28,'1600 N',red,'start')}
    {path('M98 96A10 29 0 1 1 98 138',2,red)}
    {arrow(104,145,97,137)}{label(82,169,'28 N·m',red)}
    {path('M174 65V164',2,inside,'none','4 3')}{path('M174 66L142 40H103',1,inside)}
    {label(94,45,'Section',inside,'end')}
    {span(42,378,227,171,'240 mm')}
    {label(210,255,'Offset of section exaggerated',gray,'middle',14)}
  </>),
} satisfies Figures
