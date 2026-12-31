import {drawing,ink,wash,circle,label,axis,arrow} from '../../Ink'

export default drawing('Three displacement stations',
  'The left, center and right stations represent equal point masses with parallel displacement axes. A single arrow marks the positive reference direction for all three. Each mass is at its reference position.',199,<>
    {[98,221,344].map((x,i)=><g key={x}>
      {axis(x,57,x,153)}
      {circle(x,105,14,wash,ink,1.8)}{circle(x,105,3,ink)}
      {label(x,176,['left','center','right'][i],ink,'middle',17)}
    </g>)}
    {arrow(43,139,43,69,ink,true,1.65)}
    {label(43,57,'+',ink,'middle',19)}
    {label(221,32,'equal masses',ink,'middle',17)}
  </>)
