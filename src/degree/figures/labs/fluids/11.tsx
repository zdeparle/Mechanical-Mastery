import {drawing,ink,paper,wash,green,path,rect,circle,label,axis,arrow} from '../../Ink'

export default drawing('Tap locations along the bore',
  'A station diagram unfolds the pipe along its centerline. The fitting sets the origin. One generic pressure tap is drawn on each side. The spacing, elevations and total number of ports are unspecified in this view.',205,<>
    {path('M17 89 H104 V58 M116 58 V89 H195 M225 89 H304 V58 M316 58 V89 H403 M17 141 H195 M225 141 H403',1.8)}
    {[110,310].map(x=><g key={x}>
      {circle(x,41,18,paper,ink)}
      {label(x,47,'p',ink,'middle',17)}
      {label(x-24,68,'tap',ink,'end',17)}
    </g>)}
    {rect(195,81,30,68, wash)}
    {rect(192,75,36,10,paper)}{rect(192,145,36,10,paper)}
    {axis(210,52,210,175)}
    {label(210,36,'fitting',ink,'middle',17)}
    {arrow(71,115,158,115,green)}
    {arrow(260,115,347,115,green)}
    {label(210,193,'station zero',ink,'middle',17)}
    {label(84,167,'upstream',ink,'middle',16)}
    {label(334,167,'downstream',ink,'middle',16)}
  </>)
