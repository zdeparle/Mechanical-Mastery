import {drawing,ink,paper,wash,gray,green,inside,path,circle,label,hatch} from '../Ink'

export default drawing('Side view of the hinged gate',
  'A gate extends down 1.20 m from a top hinge at the free surface. The dashed horizontal line marks the 0.60 m force arm assumed in the linkage design.',240,<>
    {path('M24 43 H195 V203 H24 Z',1,'none',wash)}
    {path('M24 43 H195 M41 49 H67 M47 55 H61 M110 49 H136 M116 55 H130',1.5,green)}
    {label(99,27,'Free surface',green)}
    {hatch(189,43,12,160,6)}
    {path('M194 44 l21 -25 h17',1.8,ink)}
    {circle(195,43,10,paper)}
    {circle(195,43,3,ink)}
    {label(244,26,'Top hinge',ink,'start')}
    {path('M26 123 H217',1.8,inside,'none','6 5')}
    {label(95,108,'Design line',inside)}
    {path('M214 43 H377 M211 123 H258 M211 203 H377 M246 43 V123 M366 43 V203',1,gray)}
    {path('M243 51 L246 43 L249 51 Z M243 115 L246 123 L249 115 Z M363 51 L366 43 L369 51 Z M363 195 L366 203 L369 195 Z',1,gray,gray)}
    {label(259,92,'0.60 m',inside,'start')}
    {label(354,162,'1.20 m',ink,'end')}
    {label(195,228,'Gate')}
  </>)
