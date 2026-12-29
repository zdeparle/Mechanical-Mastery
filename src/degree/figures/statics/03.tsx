import {drawing,label,path,rect,circle,span,axis,arrow,hub,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-2':drawing('Loads on the plate',
    'Planar plate with origin O at its lower left. A 1200 N force acts down 1.80 m right of O. A 500 N force acts right at 0.300 m above O. A separate 90 N·m couple is counterclockwise.',247,<>
    {rect(112,97,270,99,wash,ink,1)}
    {axis(96,196,402,196)}{circle(112,196,3,ink)}
    {label(97,214,'O')}{label(399,185,'x',gray)}
    {arrow(346,39,346,96)}{label(346,26,'1200 N',red)}
    {arrow(23,157,111,157)}{label(62,143,'500 N',red)}
    {path('M26 159V196H103M26 165V188M22 165L26 157L30 165M22 188L26 196L30 188',1,gray)}
    {label(69,181,'0.300 m',ink,'middle',15)}
    {path('M213 146A29 29 0 1 0 184 175',2,red)}
    {path('M172 170L184 175L171 179Z',1.5,red,red)}
    {label(274,151,'90 N·m',red)}
    {span(112,346,233,204,'1.80 m')}
  </>),
  'problem-1':drawing('Force line relative to the pin',
    'Plan view. A force with components −50 N horizontal and +80 N vertical acts at an eye 100 mm right and 100 mm above the pin. Axes increase right and up.',289,<>
    {path('M123 204L245 82Q263 64 278 79Q293 94 275 112L153 234Z',1.7,ink,wash)}
    {axis(113,219,326,219)}{axis(138,233,138,34)}
    {hub(138,219,17)}{circle(260,97,8)}
    {arrow(256,90.6,216,26.6)}
    {label(245,38,'(−50, 80) N',red,'start')}
    {span(138,260,270,244,'100 mm')}
    {path('M260 108V244M274 97H313M274 219H313M305 97V219M301 110L305 97L309 110M301 206L305 219L309 206',1,gray)}
    {label(319,163,'100 mm',ink,'start')}
    {label(103,224,'Pin',ink,'end')}
    {label(138,24,'y',gray)}{label(337,224,'x',gray)}
  </>)
} satisfies Figures
