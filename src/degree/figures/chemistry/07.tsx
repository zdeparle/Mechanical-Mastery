import {drawing,label,path,rect,arrow,paper,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'problem-2':drawing('Expansion with liquid present',
    'A movable piston encloses vapor above its pure liquid. The solid piston outline is its original position. The dashed line is slightly higher. Temperature stays fixed. Relative amounts and displacement are schematic.',254,<>
    {path('M60 38V216H249V38',3.2)}
    {rect(61,153,187,62,wash,'none')}
    {path('M62 153H248',2,inside)}
    {rect(62,80,185,13,paper)}
    {rect(148,16,13,64,wash)}
    {path('M62 50H246V63H62Z',1.35,motion,'none','5 4')}
    {label(154,131,'Vapor')}{label(154,191,'Liquid',inside)}
    {arrow(278,87,278,57,motion)}
    {label(299,65,'Piston',motion,'start')}
    {label(328,145,'Fixed T')}
    {label(212,240,'Movement enlarged',gray)}
  </>),
  assignment:drawing('Durations from the buffer record',
    'Three adjacent time intervals are drawn to scale. The first lasts 160 s. The middle lasts 960 s and the final one 120 s. Net input is 100 W throughout. This is a timeline without a temperature axis.',207,<>
    {rect(24,95,48,33,wash)}{rect(72,95,288,33,paper)}{rect(360,95,36,33,wash)}
    {label(216,117,'960 s',inside)}
    {path('M48 91V70M378 91V70',1.1)}
    {label(48,56,'160 s')}{label(378,56,'120 s')}
    {label(214,30,'100 W throughout',red)}
    {arrow(24,159,396,159,gray,true,1.3)}
    {label(210,189,'Elapsed time',gray)}
  </>)
} satisfies Figures
