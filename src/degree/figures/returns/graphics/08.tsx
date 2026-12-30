import {drawing,axis,circle,label,path,span,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Measured hole center in the datum frame",
    "Two perpendicular dimensions locate the axis relative to its target. Both offsets are +0.04 mm. No allowance boundary is drawn.",209,<>
    {axis(88,158,332,158)}{axis(133,35,133,191)}
    {path('M121 158H145 M133 146V170',2)}{circle(245,46,5,red,red)}
    {label(259,39,'axis',red,'start')}{label(117,180,'target',ink,'end')}
    {path('M245 57V192 M253 46H292 M282 46V158',1,gray)}
    {span(133,245,189,170,'+0.04 mm')}{label(295,105,'+0.04 mm',ink,'start')}
  </>)
} satisfies PairDrawings
