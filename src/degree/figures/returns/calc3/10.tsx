import {drawing,arrow,axis,circle,label,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two point sensors and a vertical axis",
    "The rotation axis is parallel to z and passes through the marked point. Both sensor coordinates are in the same oblique frame, in meters.",257,<>
    {arrow(150,194,230,194,ink,true,1.3)}{arrow(150,194,195,167,ink,true,1.3)}{arrow(150,194,150,139,ink,true,1.3)}
    {label(241,199,'x')}{label(209,166,'y')}{label(179,133,'z')}
    {axis(160,30,160,224)}{circle(160,212,4,ink)}
    {circle(230,54,6,red,red)}{circle(125,129,6,red,red)}
    {label(245,51,'1 kg',red,'start')}{label(245,77,'(2, 0, 5) m',ink,'start')}
    {label(74,85,'3 kg',red)}{label(78,110,'(−1, 1, 2) m')}
    {label(180,240,'axis (1, −2, 0) m',ink,'start')}
  </>)
} satisfies PairDrawings
