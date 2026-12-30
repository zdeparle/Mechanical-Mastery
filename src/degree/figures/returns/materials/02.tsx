import {drawing,arrow,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Detector reading and crystal planes",
    "The dashed extension continues the incident direction. The detector lies at 2θ = 90° to that extension. Repeated lines mark one family of planes.",206,<>
    {path('M98 131H316 M98 151H316 M98 171H316',1.6)}
    {arrow(106,27,210,131,red)}{arrow(210,131,314,27,red)}
    {path('M210 131L275 196',1,gray,'none','5 5')}
    {path('M232 109L254 131L232 153',1.4,red)}
    {label(285,116,'2θ = 90°',red,'start')}{label(95,31,'0.140 nm',ink,'end')}{label(84,157,'planes',ink,'end')}
  </>)
} satisfies PairDrawings
