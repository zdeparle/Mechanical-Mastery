import {drawing,label,path,rect,circle,span,axis,arrow,hatch,ink,gray,wash,red,motion,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two paths to the same corner',
    'Both paths go from (0, 0) to (0.60, 0.30) m. One is a smooth parabola tangent to the horizontal at the origin. The broken route goes straight up first, then right. The applied horizontal force increases with height.',282,<>
    {axis(77,214,77,29)}{axis(52,204,390,204)}
    {path('M77 204V68H349',2.6,motion,'none','6 4')}
    {path('M77 204Q213 204 349 68',2.5)}
    {path('M72 123L77 112L82 123M191 63L202 68L191 73',2,motion)}
    {path('M202 170L213 170L208 180',1.75)}
    {circle(77,204,4,ink)}{circle(349,68,4,ink)}
    {label(58,220,'O')}{label(172,50,'Up, then right',motion)}
    {label(299,172,'Guide')}
    {label(350,31,'(0.60, 0.30)',ink,'middle',15)}
    {label(62,33,'y',gray)}{label(397,209,'x',gray)}
    {arrow(77,108,164,108)}{arrow(77,158,118.7,158)}
    {label(187,112,'Fₓ',red)}
    {span(77,349,260,222,'0.60 m')}
    {path('M349 79V222',1,gray)}
  </>),
  'example-3':drawing('A moving load and an inclined line',
    'A line pulls to the right at 30 degrees above horizontal with 150 N. The load moves to the right at 1.80 m/s along the horizontal track.',248,<>
    {hatch(24,214,360,10)}
    {rect(62,115,129,99,wash,ink,5)}
    {path('M69 126H183V204H69ZM69 126L183 204M183 126L69 204',1,gray)}
    {circle(196,161,5)}
    {arrow(201,158.113,386.52,51)}
    {label(297,73,'150 N',red)}
    {axis(202,161,394,161)}
    {path('M280 161A84 84 0 0 0 268.75 119',1,gray)}
    {label(310,139,'30°')}
    {arrow(63,87,187,87,motion)}{label(125,68,'1.80 m/s',motion)}
  </>)
} satisfies Figures
