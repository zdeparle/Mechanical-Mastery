import {drawing, ink, paper, red, gray, path, circle, label, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("A density with unknown slope",
    "The density is zero outside the dimensionless interval from 0 to 2. Inside, the line f(x) = cx rises from zero to 2c. A vertical guide at 1 separates the two halves of the interval. The height scale is symbolic.", 209, <>
    {arrow(16,157,395,157,gray,true,1.4)}
    {arrow(73,169,73,14,gray,true,1.4)}
    {path('M73 38H333V157M203 97.5V157',1,gray,'none','5 4')}
    {path('M15 157H73L333 38 M333 157H374',2.1,ink)}
    {circle(333,38,4,ink,ink)}
    {circle(333,157,4,paper,ink)}
    {label(55,43,'2c',ink,'end')}
    {label(195,73,'f(x) = cx')}
    {label(73,181,'0')}{label(203,181,'1')}{label(333,181,'2')}
    {label(389,182,'x',gray)}
  </>),
  'example-2': drawing("Specification limits on a normal model",
    "A normal density is centered at 10.02 mm with standard deviation 0.02 mm. The lower and upper specification limits are at 9.98 and 10.04 mm respectively. The curve uses a single dimension scale.", 216, <>
    {path('M26 158H394',1.4)}
    {path(Array.from({length:181},(_,i)=>(i?'L':'M')+(30+2*i)+' '+(158-116*Math.exp(-((i-90)**2)/1250))).join(' '),2)}
    {path('M210 36V158',1.1,gray,'none','5 5')}
    {path('M110 82V163M260 61V163',1.8,red)}
    {label(110,182,'9.98',red)}{label(210,25,'10.02')}{label(260,182,'10.04',red)}
    {label(325,33,'σ = 0.02 mm')}
    {label(210,206,'Dimension in mm',gray)}
  </>),
  'assignment': drawing("Two service intervals of equal length",
    "For a new seal the 250 h run starts at installation. For the second seal the same run begins at 500 h, conditional on survival to that point. The dashed segment indicates its prior service. Lengths are proportional to operating time.", 180, <>
    {path('M49 73H149M249 133H349',7,ink)}
    {path('M49 133H242',1.2,gray,'none','6 5')}
    {circle(49,73,5,paper,ink,2)}
    {circle(249,133,5,paper,ink,2)}
    {span(49,149,41,62,'250 h')}
    {span(249,349,101,124,'250 h')}
    {label(49,162,'0')}{label(249,162,'500 h')}
    {label(252,53,'New seal')}
    {label(123,120,'Prior service',gray)}
  </>),
} satisfies Figures
