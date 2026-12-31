import {drawing,circle,label,path,rect,span,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("Advance during a single block",
  "A coupon edge is viewed before and after a generic cycling block. The original tip and the later tip bound the increase Δa in crack length. The graphic is schematic, with no observed advance or rate encoded.",211,<>
    {rect(39,71,348,100,wash)}
    {path('M38 114 L164 121 L38 128 Z',1.5,paper,paper)}
    {path('M39 114 L164 121 L39 128',2,ink)}
    {path('M164 121 H267',2.6,inside)}
    {circle(164,121,4.5,paper,ink,1.7)}
    {circle(267,121,4.5,paper,inside,1.7)}
    {path('M164 116 V95 M267 116 V95',1,gray)}
    {span(164,267,52,95,'Δa')}
    {label(215,20,'block advance',inside,'middle',17)}
    {label(97,100,'crack',ink)}
    {label(164,149,'start',ink)}
    {label(267,149,'end',inside)}
    {label(214,197,'coupon',ink,'middle',17)}
  </>)
