import {drawing,ink,wash,red,gray,path,rect,label,arrow,span,support} from '../../Ink'

export default drawing('Rail and housing reference',
  'A 600 N force acts downward halfway along a 1.20 m span. A separate level reference in the housing defines positive upward displacement v. The drawing shows the load layout before settlement or bending.',220,<>
    {rect(46,78,328,13,wash)}
    {support(46,91)}{support(374,91,true)}
    {arrow(210,15,210,77,red)}
    {label(265,40,'600 N',red,'middle',17)}
    {label(115,61,'rail',ink,'middle',17)}
    {span(46,374,155,127,'1.20 m')}
    {path('M34 200 H391',1.25,gray,'none','13 4 3 4')}
    {label(211,191,'housing reference',ink,'middle',17)}
    {arrow(78,201,78,170,ink,true,1.55)}
    {label(98,185,'+v',ink,'middle',17)}
  </>)
