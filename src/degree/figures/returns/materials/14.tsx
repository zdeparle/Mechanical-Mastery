import {drawing,circle,label,path,rect,span,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two tie lengths with the same joints",
    "The original tie is 400 mm long and the replacement is 900 mm. Both end joints are included in the original 0.180 mm measurement.",226,<>
    {[0,1].map(i=><g key={i}>
      {rect(82,i?148:62,i?252:112,18)}
      {[72,i?344:204].map(x=><g key={x}>{rect(x-12,i?139:53,24,36,wash,ink,4)}{circle(x,i?157:71,5)}</g>)}
    </g>)}
    {span(82,194,31,47,'400 mm')}{span(82,334,207,183,'900 mm')}
    {path('M60 94V111H216V94 M216 111L242 90',1,gray)}
    {label(246,77,'with joints',ink,'start')}{label(246,104,'0.180 mm',ink,'start')}
  </>)
} satisfies PairDrawings
