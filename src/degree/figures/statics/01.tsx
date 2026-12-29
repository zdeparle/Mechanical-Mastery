import {drawing,label,path,circle,span,axis,arrow,gray,red,type Figures} from '../Ink'

export default {
  'example-3':drawing('Cable paths from above',
    'Plan in meters. A and C lie at the lower and upper left of the four-meter square. B and D lie at the upper and lower right. The lines cross in plan at (2, 2). The endpoint elevations z are listed separately. Pulls are 900 N from A toward B and 450 N from C toward D.',260,<>
    {path('M66 34H242V210H66Z',1,gray,'none','5 4')}
    {axis(154,73,154,174)}{axis(54,122,253,122)}
    {path('M66 210L242 34M66 34L242 210',2)}
    {arrow(73,203,112,164)}{arrow(73,41,92.5,60.5)}
    {circle(66,34,6)}{circle(66,210,6)}{circle(242,34,6)}{circle(242,210,6)}
    {label(48,39,'C')}{label(48,215,'A')}{label(262,39,'B')}{label(262,215,'D')}
    {label(136,58,'450 N',red)}{label(136,196,'900 N',red)}
    {span(66,242,245,219,'4 m')}
    {path('M291 30V215',1,gray)}
    {label(352,46,'z  (m)',gray)}{path('M312 59H393',1,gray)}
    {label(352,86,'A   0')}{label(352,118,'B   2')}
    {label(352,162,'C   1')}{label(352,194,'D   3')}
    {arrow(326,240,382,240,gray,true,1.2)}{arrow(326,240,326,210,gray,true,1.2)}
    {label(396,245,'x',gray)}{label(310,219,'y',gray)}
  </>)
} satisfies Figures
