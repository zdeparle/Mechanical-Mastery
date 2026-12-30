import {drawing,circle,label,path,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Circular tool on a straight pass",
    "The center of a 5 mm radius tool travels from (0, 0) to (60, 80) mm. Both end positions are shown. A stationary disk of radius 7 mm has center (14, 52) mm.",250,<>
    {path('M116 212L251 32',1.8,motion,'none','6 4')}
    {[0,1].map(t=><g key={t}>
     {circle(116+135*t,212-180*t,11.25)}
     {circle(116+135*t,212-180*t,2.5,ink)}
    </g>)}
    {circle(147.5,95,15.75,wash,ink,1.8)}{circle(147.5,95,2.5,ink)}
    {path('M127 95H102 M140 78L114 44H61 M129 212H197 M266 32H281',1.1,gray)}
    {label(95,100,'R7 mm',ink,'end')}
    {label(72,32,'(14, 52) mm')}
    {label(205,218,'R5 mm',ink,'start')}
    {label(288,38,'(60, 80) mm',ink,'start')}
    {label(92,218,'(0, 0)',ink,'end')}
  </>)
} satisfies PairDrawings
