import {arrow,axis,circle,drawing,gray,hatch,ink,label,motion,paper,path,rect,red,span,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Jaw positions and mass-center line',
    'Front elevation. Two point contacts at the same height are 40 mm to the left and right of the midpoint O. The vertical line through the center of mass lies 12 mm to the right of O. Its height is unspecified. The arrow indicates positive travel, with contact forces left to draw.',248,<>
    {rect(90,64,240,113,wash,ink,2)}
    {axis(210,35,210,200)}
    {path('M246 48V183',1.5,red,'none','6 4')}
    {label(247,25,'Mass center',red)}
    {label(247,47,'+12 mm',red)}
    {hatch(46,83,21,76)}
    {hatch(353,83,21,76)}
    {path('M67 104L90 121L67 138Z M353 104L330 121L353 138Z',1.6,ink,paper)}
    {axis(80,121,340,121)}
    {circle(90,121,3,ink)}{circle(330,121,3,ink)}
    {circle(210,121,3,paper)}{label(193,112,'O')}
    {arrow(28,164,28,65,motion,true)}{label(29,48,'+z',motion)}
    {span(90,210,227,182,'40 mm')}{span(210,330,227,182,'40 mm')}
  </>),
  transfer:drawing('Two contact positions relative to the insert',
    'Horizontal coordinate detail with the original midpoint O fixed as reference. The mass-center line lies 26 mm to the right of O. Both contact locations shift right by an unknown s, preserving their 80 mm spacing. The illustrated shift is arbitrary.',239,<>
    {label(17,23,'Original pair',gray,'start')}
    {label(283,23,'Mass center',red)}
    {path('M41 62H393 M41 160H393',1.05,gray)}
    {axis(169,36,169,187)}
    {path('M247 34V184',1.5,red,'none','6 4')}
    {label(258,52,'+26 mm',red,'start')}
    {[49,289].map(x=><g key={x}>{circle(x,62,5,paper,ink,1.6)}</g>)}
    {label(155,52,'O',ink,'end')}
    {axis(204,90,204,183)}
    {path('M169 108H204 M177 105l-8 3 8 3 M196 105l8 3-8 3',1,motion)}
    {label(186,98,'s',motion)}
    {label(16,142,'Shifted pair',ink,'start')}
    {[84,324].map(x=><g key={x}>{circle(x,160,5,wash,ink,1.6)}</g>)}
    {label(194,150,'O′',ink,'end')}
    {span(84,324,215,171,'80 mm')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
