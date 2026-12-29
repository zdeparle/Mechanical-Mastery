import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('Camera above the foot reference',
    'Front view. The center of mass is marked 35 mm to the right and 70 mm above the foot reference O. The 28 N weight acts vertically downward through the center of mass. The camera outline is schematic.',327,<>
    {hatch(58,244,285,13,10)}
    {rect(110,230,155,14,paper,ink,2)}
    {path('M158 230V181H129V167H283V181H191V230Z',1.6,ink,wash)}
    {rect(87,63,228,104,wash,ink,10)}
    {path('M92 82H310M145 64L160 45H211L226 64M239 50H285V63H239Z',1.65)}
    {rect(98,92,42,65,paper,ink,6)}
    {path('M105 107H133M105 116H133M105 125H133M105 134H133',1.1,gray)}
    {circle(187,115,41,wash)}{circle(187,115,34)}{circle(187,115,24,wash)}
    {circle(187,115,18)}{circle(181,109,5,wash)}
    {circle(276,102,6)}{circle(296,102,6)}
    {axis(175,194,175,274)}{axis(245,72,245,274)}
    {circle(175,244,3,ink)}{label(138,219,'O')}
    {circle(245,104,6,paper,red,2)}
    {path('M239 104H251M245 98V110',1.6,red)}
    {arrow(245,110,245,201)}{label(261,198,'28 N',red,'start')}
    {path('M324 104H371M346 244H371M362 104V244M358 114L362 104L366 114M358 234L362 244L366 234',1,gray)}
    <g transform="translate(362 174) rotate(-90)">{label(0,5,'70 mm')}</g>
    {span(175,245,298,263,'35 mm')}
    {label(303,300,'NTS',gray)}
  </>),
  'example-3':drawing('Driver access in plan',
    'View down the screw axis. The driver is a circle 12 mm in diameter. Its center lies 7 mm from the nearby flat wall. The screw and driver share a centerline.',256,<>
    {circle(187,130,90,wash)}{circle(187,130,47,paper)}
    {path('M160 130L174 106.6H201L214 130L201 153.4H174Z',1.6,ink,wash)}
    {hatch(292,26,19,201)}
    {axis(74,130,325,130)}{axis(187,26,187,236)}
    {span(187,292,30,39,'7 mm')}
    {path('M111 177L75 199H35',1,gray)}
    {label(22,223,'Ø12 mm',ink,'start')}
    {label(355,91,'Wall',gray)}
    {label(157,248,'Tool axis',gray)}
  </>)
} satisfies Figures
