import {drawing,arrow,axis,hatch,label,path,rect,span,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Crate and horizontal push",
    "The weight is centered over the footprint. The given half-width is 0.30 m, and the push acts 1.00 m above the level floor.",255,<>
    {rect(159,14,102,190)}{axis(210,7,210,202)}
    {arrow(64,34,158,34)}{label(107,24,'push',red)}
    {arrow(210,70,210,153)}{label(230,118,'W',red)}
    {hatch(47,204,332,10)}{path('M266 34H323 M316 34V204 M310 204H322',1,gray)}
    {label(326,126,'1.00 m',ink,'start')}{path('M210 217V245 M261 217V245 M210 239H261',1,gray)}
    {label(268,244,'0.30 m',ink,'start')}{label(87,238,'μ = 0.40')}
  </>),
  b:drawing("Cabinet and offset weight",
    "The cabinet stands on its 0.60 m base. Its 640 N weight acts 100 mm right of the base midpoint. Push height is unspecified.",260,<>
    {rect(156,38,72,168)}{hatch(82,206,261,11)}{axis(192,31,192,205)}
    {arrow(204,76,204,159)}{label(278,144,'640 N',red)}
    {path('M212 124L236 137',1,gray)}
    {span(156,228,245,221,'0.60 m')}
    {path('M147 38H109 M116 38V206 M110 206H122',1,gray)}{label(106,128,'1.4 m',ink,'end')}
    {path('M192 25V17H204V65 M204 17H247',1,gray)}
    {label(255,24,'100 mm',ink,'start')}{label(298,72,'push right',red)}
  </>)
} satisfies PairDrawings
