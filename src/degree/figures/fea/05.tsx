import {drawing,arrow,axis,circle,label,path,rect,span,support,gray,ink,inside,motion,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Motion at an inclined bar end",
    "An initially straight bar joins a fixed pin at the origin to a pin 300 mm right and 400 mm above. The top pin moves 0.20 mm right and 0.10 mm down. Only the motion is exaggerated.",286,<>
    {path('M86 214L218 38',8,ink)}{path('M86 214L218 38',5,wash)}
    {support(86,214)}{circle(218,38,4)}
    {path('M86 208V28 M86 38H212 M218 47V256',1,gray,'none','4 4')}
    {path('M39 38H79 M39 214H75 M46 38V214 M43 46L46 38L49 46 M43 206L46 214L49 206',1,gray)}
    <g transform="translate(31 126) rotate(-90)">{label(0,0,'400 mm')}</g>
    {span(86,218,268,246,'300 mm')}
    {path('M224 38H310V84',1.5,motion,'none','4 4')}
    {arrow(222,40,310,84,motion)}
    {label(265,25,'+0.20',motion)}{label(324,67,'−0.10',motion,'start')}
    {label(311,129,'Motion in mm',gray,'middle',15)}
    {label(311,150,'Enlarged',gray,'middle',15)}
    {label(306,222,'EA = 5 MN')}
  </>),
  'example-2':drawing("Symmetric pair at a loaded pin",
    "Two equal axial bars rise inward from fixed anchors to one free pin. Each runs four units horizontally for three vertically. A force of 360 N points down from the common pin.",241,<>
    {path('M42 175L210 49L378 175',7)}{path('M42 175L210 49L378 175',4,gray)}
    {support(42,175)}{support(378,175)}
    {axis(210,26,210,196)}
    {arrow(210,54,210,164)}
    {circle(210,49,5)}
    {label(210,23,'Free pin')}{label(225,136,'360 N',red,'start')}
    {label(96,74,'(0.8, 0.6)',inside)}
    {label(321,74,'(−0.8, 0.6)',inside)}
    {label(210,222,'Both k = 1000 N/mm')}
  </>),
  'example-3':drawing("Three tension-only ties",
    "One tie comes from the left and one from below. The third runs up and right with direction cosines 0.6 and 0.8. At the common pin, applied forces point right and upward. All anchors are fixed.",294,<>
    {path('M41 107H234V239 M135 239L234 107',2.5)}
    <g transform="translate(41 107) rotate(90)">{support(0,0)}</g>
    {support(135,239)}{support(234,239)}
    {circle(234,107,5)}
    {arrow(234,102,234,14)}{arrow(239,107,261,107)}
    {label(249,40,'120 N',red,'start')}{label(275,112,'30 N',red,'start')}
    {label(93,94,'(1, 0)',inside)}{label(247,195,'(0, 1)',inside,'start')}
    {label(100,178,'(0.6, 0.8)',inside)}
    {path('M165 183H177',1,inside)}
    {label(317,285,'k = 1000 N/mm each',gray,'middle',15)}
  </>),
  'assignment':drawing("Two bars at a carriage pin",
    "A horizontal 600 N/mm bar and a 1000 N/mm bar sloping up to the right meet at the carriage pin. The load components are 120 N right and 160 N down.",231,<>
    {path('M40 45H241L130 193',7)}{path('M40 45H241L130 193',4,gray)}
    <g transform="translate(40 45) rotate(90)">{support(0,0)}</g>
    {support(130,193)}
    {rect(221,25,40,40,wash,ink,6)}
    {circle(241,45,4)}
    {arrow(246,45,327,45)}{arrow(241,50,241,158)}
    {label(286,30,'120 N',red)}{label(253,125,'160 N',red,'start')}
    {label(122,31,'600 N/mm')}
    {label(91,110,'1000 N/mm')}
    {label(99,135,'(0.6, 0.8)',inside)}{path('M154 132H174',1,inside)}
    {label(309,210,'Carriage free in x, y',gray,'middle',14)}
  </>),
} satisfies Figures
