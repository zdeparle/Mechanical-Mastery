import {trace,guide,tx,ty,axes} from '../Plane'
import {green,hub,drawing,label,path,rect,circle,span,axis,arrow,hatch,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'5372b89946aa', ...drawing('Path and applied force at an intermediate point',
  'The path starts at the origin and ends at (L, h). A representative point has coordinates (Lu², hu). The horizontal component of the force is pu and the vertical component is −q. Component scales are illustrative.',229,<>
  {axes(52,174,11,396,33,189)}
  {label(27,22,'y')}{label(396,197,'x')}
  {path(trace(t=>[52+279*t*t,174-139*t],0,1),2.3,green)}
  {guide('M52 35H331V174')}
  {circle(331,35,3.5,ink)}{label(365,32,'u = 1')}
  {circle(169.88,83.65,4,ink)}
  {arrow(175,83.65,272,83.65,red)}{arrow(169.88,89,169.88,157,red)}
  {label(270,72,'pu',red)}{label(148,137,'−q',red)}
  {ty(52,35,'h')}{tx(331,174,'L')}{label(36,197,'O')}
  {label(186,215,'fixed axes')}
</>)}

export default {
  assignment:drawing('Rail and shuttle during the forward move',
    'A 12 kg shuttle is shown partway through a 6.0 m move lasting 3.0 s. Resistance of 12 N acts to the left. Positive motion is right. The drive can exchange power in either direction.',205,<>
    {rect(47,113,322,12,wash,ink,2)}{hatch(67,125,37,10)}{hatch(313,125,37,10)}
    {rect(150,57,120,37,wash,ink,4)}{hub(168,103,10)}{hub(252,103,10)}
    {label(210,81,'12 kg')}{arrow(146,75,56,75,red)}{label(97,60,'12 N',red)}
    {arrow(276,76,367,76,motion)}{label(319,61,'+x',motion)}
    {axis(47,94,47,158)}{axis(369,94,369,158)}{span(47,369,178,143,'6.0 m')}
    {label(210,25,'move time 3.0 s')}
  </>),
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
